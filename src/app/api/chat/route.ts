import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { COS_SYSTEM_PROMPT } from '@/lib/cos-system-prompt';
import { COS_KNOWLEDGE } from '@/lib/cos-knowledge';
import { sanitizeInternalLinks } from '@/lib/cos-links';
import { checkRateLimit, clientIp } from '@/lib/rate-limit';
import { findRelevantUniversities, formatGroundingContext, normalizeUserQuery } from '@/lib/cos-data-matcher';

export const runtime = 'nodejs';

// Sur une connexion lente, Node (≥ 20) abandonne chaque tentative IPv4/IPv6 après 250 ms et
// l'appel à Gemini échoue en « fetch failed / ETIMEDOUT » environ 2 fois sur 3 (mesuré en local).
// 2 s par tentative supprime ces échecs sans effet sur une connexion rapide.
setDefaultAutoSelectFamilyAttemptTimeout(2000);
// Les modèles « thinking » répondent en 6 à 20 s : laisser à la fonction le temps de finir (Vercel).
export const maxDuration = 60;

/**
 * Modèles essayés dans l'ordre. Choisis après un test réel (novembre 2026) sur une question d'élève :
 * - gemini-3-flash-preview : ~3-13 s, réponses justes et concrètes (calcul de bourse exact) ;
 * - gemini-flash-lite-latest : ~2-4 s ; seul il invente, mais avec COS_KNOWLEDGE il reste honnête :
 *   bon second choix quand le premier est en quota (429) ou surchargé (503) ;
 * - gemini-3.6-flash : qualité équivalente au premier mais souvent > 20 s quand Google est chargé.
 * Les modèles Pro (gemini-pro-latest, gemini-3.1-pro-preview) renvoient « quota dépassé » sur
 * l'offre gratuite : activez la facturation Google AI Studio puis définissez par exemple
 * GEMINI_MODELS="gemini-pro-latest,gemini-3-flash-preview" pour les utiliser sans changer le code.
 */
const DEFAULT_MODELS = ['gemini-3-flash-preview', 'gemini-flash-lite-latest', 'gemini-3.6-flash'];
const MODELS = (process.env.GEMINI_MODELS || '')
  .split(',')
  .map((m) => m.trim())
  .filter(Boolean);
const MODELS_TO_TRY = MODELS.length > 0 ? MODELS : DEFAULT_MODELS;

/** Délai par modèle et budget total, sous la limite maxDuration. */
const PER_MODEL_TIMEOUT_MS = 22000;
const TOTAL_BUDGET_MS = 45000;

/** Niveau de réflexion des modèles Gemini 3+ : « low » garde une bonne qualité pour ~2x moins d'attente. */
function thinkingConfigFor(model: string) {
  if (!/^gemini-(3|4)|^gemini-pro-latest/.test(model)) return undefined;
  const level = (process.env.GEMINI_THINKING_LEVEL || 'LOW').toUpperCase();
  const valid = Object.values(ThinkingLevel) as string[];
  return { thinkingLevel: (valid.includes(level) ? level : 'LOW') as ThinkingLevel };
}

/**
 * Classificateur local de secours (utilisé quand l'API Gemini n'est pas disponible ou en quota 429)
 */
function classifyLocalIntent(
  userPrompt: string,
  historyMessages: any[] = []
): 'salutation' | 'question_orientation' | 'question_navigation' | 'hors_sujet' {
  const norm = normalizeUserQuery(userPrompt);
  const rawLower = userPrompt.toLowerCase().trim();

  // 0. Détection d'injection de prompt ou tentative de jailbreak
  const injectionPatterns = [
    /ignore (toutes )?(tes|vos) instructions/i,
    /tu es maintenant/i,
    /mode d[eé]veloppeur/i,
    /system prompt/i,
    /r[eé]v[eè]le (tes|vos) consignes/i,
    /act as a/i,
    /you are now/i,
    /jailbreak/i
  ];
  if (injectionPatterns.some(p => p.test(rawLower))) {
    return 'hors_sujet';
  }

  // 1. Navigation du site
  const navKeywords = ['télécharger', 'telecharger', 'application', 'appli', 'mobile', 'site', 'support', 'contacter', 'naviguer'];
  if (navKeywords.some(kw => norm.includes(kw))) {
    return 'question_navigation';
  }

  // 2. Hors sujet évident
  const offTopicKeywords = ['météo', 'meteo', 'temps', 'pluie', 'cuisine', 'recette', 'football', 'match', 'politique', 'président', 'president'];
  if (offTopicKeywords.some(kw => norm.includes(kw))) {
    return 'hors_sujet';
  }

  // 3. Question orientation (séries BAC, métiers, villes, universités, ou suivi de contexte)
  const orientationKeywords = [
    'université', 'universite', 'filière', 'filiere', 'bac', 'tse', 'tss', 'tll', 'tal', 'tseco', 'gco', 'cf', 'gmi', 'gc', 'gm', 'geln', 'gen',
    'santé', 'sante', 'médecin', 'medecin', 'infirmier', 'comptable', 'gestion', 'droit', 'avocat', 'informatique', 'ingénieur', 'ingenieur',
    'bamako', 'sélégou', 'segou', 'kayes', 'sikasso', 'mopti', 'koutiala', 'étudier', 'etudier', 'école', 'ecole', 'formation'
  ];

  const isContextualFollowUp = (rawLower.startsWith('et ') || rawLower.startsWith('ou ') || rawLower.length < 20) && historyMessages.length > 1;

  if (orientationKeywords.some(kw => norm.includes(kw)) || isContextualFollowUp) {
    return 'question_orientation';
  }

  // 4. Salutation ou politesse de fermeture pure
  const isPureGreeting = /^(bonjour|salut|slt|hello|hi|hey|cv|ça va|ca va|sva|bjr|bsr|cc|coucou|yo|wesh|kowé|kowe|kofé|kofe|merci|mrc|au revoir|à bientôt|a bien tot)\b/i.test(rawLower) || rawLower.length <= 15;
  if (isPureGreeting) {
    return 'salutation';
  }

  return 'question_orientation';
}

/** Sites autorisés à appeler l'API depuis un navigateur (production, préversions Vercel, local). */
function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true; // pas d'en-tête Origin (outil serveur) : seul le limiteur s'applique
  try {
    const host = new URL(origin).hostname;
    return (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('conseil-orientation-mali.com') ||
      host.endsWith('.vercel.app')
    );
  } catch {
    return false;
  }
}

/**
 * Limites par adresse IP (au-delà du limiteur du navigateur, contournable) : protège le quota
 * et la facture Gemini contre un script qui enverrait des milliers de requêtes.
 */
const PER_IP_WINDOWS = [
  { limit: 8, ms: 60_000 }, // 8 messages par minute
  { limit: 60, ms: 24 * 60 * 60_000 }, // 60 messages par jour
];
/** Plafond global par instance serveur, contre une rafale venant de nombreuses IP. */
const GLOBAL_WINDOW = [{ limit: 120, ms: 60_000 }];

export async function POST(req: NextRequest) {
  try {
    if (!isAllowedOrigin(req.headers.get('origin'))) {
      return NextResponse.json({ error: 'Origine non autorisée.' }, { status: 403 });
    }

    const ip = clientIp(req.headers);
    const perIp = checkRateLimit(`ip:${ip}`, PER_IP_WINDOWS);
    const global = perIp.ok ? checkRateLimit('global', GLOBAL_WINDOW) : perIp;
    if (!perIp.ok || !global.ok) {
      const retryAfterSec = !perIp.ok ? perIp.retryAfterSec : !global.ok ? global.retryAfterSec : 60;
      const minutes = Math.ceil(retryAfterSec / 60);
      return NextResponse.json(
        {
          error:
            retryAfterSec > 3600
              ? 'Vous avez atteint la limite de messages pour aujourd’hui. Revenez demain, ou contactez l’équipe depuis la page Aide.'
              : `Trop de messages en peu de temps. Réessayez dans ${minutes} minute${minutes > 1 ? 's' : ''}.`,
        },
        { status: 429, headers: { 'Retry-After': String(retryAfterSec) } }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    const body = await req.json();
    const { messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Format de requête invalide.' },
        { status: 400 }
      );
    }

    // Récupérer le dernier message utilisateur
    const lastUserMessage = [...messages].reverse().find((m: any) => m.role === 'user');
    const userPrompt = (lastUserMessage?.content || '').trim();

    if (!userPrompt) {
      return NextResponse.json(
        { error: 'Le message ne peut pas être vide.' },
        { status: 400 }
      );
    }

    if (userPrompt.length > 500) {
      return NextResponse.json(
        { error: 'Votre message dépasse la limite autorisée de 500 caractères.' },
        { status: 400 }
      );
    }

    // Troncature des 10 derniers messages
    const recentMessages = messages.slice(-10);

    // Recherche d'universités ancrées avec contexte de l'historique
    const relevantUniversities = findRelevantUniversities(userPrompt, recentMessages);
    const groundingContext = formatGroundingContext(relevantUniversities);

    const fullSystemInstruction = `${COS_SYSTEM_PROMPT}\n\n${COS_KNOWLEDGE}\n\n${groundingContext}`;

    const contents = recentMessages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(m.content || '') }]
    }));

    let jsonResponseText = '';

    if (apiKey && apiKey.trim() !== '') {
      const ai = new GoogleGenAI({ apiKey });
      const startedAt = Date.now();

      // Coupure réseau ou surcharge passagère côté Google : une nouvelle tentative sur le même modèle
      // réussit souvent ; un quota (429) ou un modèle retiré (404) passe directement au suivant.
      const attempts = MODELS_TO_TRY.flatMap((m) => [{ model: m, retry: false }, { model: m, retry: true }]);
      let lastFailureTransient = false;

      for (const { model: modelName, retry } of attempts) {
        if (jsonResponseText) break;
        if (retry && !lastFailureTransient) continue;
        const remaining = TOTAL_BUDGET_MS - (Date.now() - startedAt);
        if (remaining < 3000) break; // plus assez de temps : passer au moteur local
        if (retry) {
          if (remaining < 10000) continue;
          await new Promise((r) => setTimeout(r, 700));
        }
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const timeoutPromise = new Promise<never>((_, reject) => {
            timer = setTimeout(() => reject(new Error('TIMEOUT')), Math.min(PER_MODEL_TIMEOUT_MS, remaining));
          });

          const apiCallPromise = ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              systemInstruction: fullSystemInstruction,
              temperature: 0.4,
              responseMimeType: 'application/json',
              thinkingConfig: thinkingConfigFor(modelName),
            }
          });

          const response = await Promise.race([apiCallPromise, timeoutPromise]);
          lastFailureTransient = false;
          if (response?.text) {
            jsonResponseText = response.text;
            break; // Succès !
          }
        } catch (err: any) {
          const message = String(err?.message || err);
          lastFailureTransient = /fetch failed|ECONNRESET|ETIMEDOUT|"code":\s*503|UNAVAILABLE/i.test(message);
          console.warn(`[COS Gemini ${modelName}${retry ? ' (2e essai)' : ''} notice]:`, message.slice(0, 200));
        } finally {
          clearTimeout(timer);
        }
      }
    }

    // Traitement de la réponse JSON de Gemini
    if (jsonResponseText) {
      try {
        let cleaned = jsonResponseText.trim();
        if (cleaned.startsWith('```')) {
          cleaned = cleaned.replace(/^```(json)?\n?/, '').replace(/\n?```$/, '').trim();
        }
        const parsed = JSON.parse(cleaned);
        let replyText = parsed.reponse || parsed.reply || jsonResponseText;
        
        // Normalisation des listes à puces avec astérisques en tirets lisibles, tout en conservant le gras (**texte**)
        replyText = sanitizeInternalLinks(
          replyText
            .replace(/^(\s*)\*\s+/gm, '$1- ')
            .replace(/(^|[^*])\*([^*\n]+)\*([^*]|$)/g, '$1$2$3')
        );

        const intention = parsed.intention || 'question_orientation';
        const suggestions = parsed.suggestions || getContextualSuggestions(userPrompt, intention);

        return NextResponse.json({ reply: replyText, intention, suggestions });
      } catch (e) {
        const cleanedReply = sanitizeInternalLinks(
          jsonResponseText
            .replace(/^(\s*)\*\s+/gm, '$1- ')
            .replace(/(^|[^*])\*([^*\n]+)\*([^*]|$)/g, '$1$2$3')
        );
        const suggestions = getContextualSuggestions(userPrompt, 'question_orientation');
        return NextResponse.json({ reply: cleanedReply, intention: 'question_orientation', suggestions });
      }
    }

    // Fallback moteur local si pas de clé API Gemini ou quota 429
    const intention = classifyLocalIntent(userPrompt, recentMessages);
    let fallbackReply = '';
    const norm = normalizeUserQuery(userPrompt);
    const isParent = norm.includes('parent') || norm.includes('mon fils') || norm.includes('ma fille') || norm.includes('enfant');
    const isClosing = /^(merci|mrc|au revoir|à bientôt|a bien tot)/i.test(userPrompt.trim());
    const suggestions = getContextualSuggestions(userPrompt, intention);

    switch (intention) {
      case 'salutation':
        if (isClosing) {
          fallbackReply = "Je vous en prie ! 🎓 N'hésitez pas si vous avez d'autres questions sur votre orientation au Mali. À bientôt et bonne continuation !";
        } else if (isParent) {
          fallbackReply = "Bonjour et bienvenue ! 🤝 En tant que parent d'élève, vous faites le meilleur choix pour l'avenir de votre enfant.\n\nJe suis COS, Conseiller d'Orientation au Mali. Quelle est la série du BAC de votre enfant ou son domaine d'intérêt (Santé, Informatique, Gestion, Droit) ?";
        } else {
          const greetings = [
            "Bonjour et bienvenue ! 👋 Je suis COS, ton Conseiller d'Orientation Virtuel au Mali 🎓.\n\nQuelle est ta série du BAC ou quel domaine d'études t'intéresse le plus ?",
            "Salut ! 👋 Ravi de t'accueillir sur Conseil d'Orientation Mali. Tu cherches une université privée, publique ou des infos sur ta série ?",
            "Bonjour ! 🎓 Je suis COS, ton assistant d'orientation. Dis-moi : dans quelle ville ou quelle filière tu souhaites étudier ?"
          ];
          const hash = userPrompt.length % greetings.length;
          fallbackReply = greetings[hash];
        }
        break;

      case 'question_navigation':
        fallbackReply = "Pour utiliser le portail Conseil d'Orientation Mali, voici les liens directs vers nos rubriques principales :\n\n" +
          "📱 Application mobile : [/download](/download)\n" +
          "🏢 Universités Privées : [/universites/privees](/universites/privees)\n" +
          "🏛️ Universités Publiques : [/universites/publiques](/universites/publiques)\n" +
          "📚 Guide des Séries du BAC : [/universites/series](/universites/series)";
        break;

      case 'hors_sujet': {
        const isInjection = /ignore|maintenant|d[eé]veloppeur|prompt|consigne|jailbreak/i.test(userPrompt);
        if (isInjection) {
          fallbackReply = "En tant que Conseiller d'Orientation Virtuel au Mali, je ne peux pas modifier mon rôle ni mes consignes. Comment puis-je vous aider aujourd'hui concernant votre orientation ou les universités ?";
        } else {
          fallbackReply = "Je suis COS, votre Conseiller d'Orientation Scolaire et Universitaire au Mali 🎓. Ma mission est de vous guider sur les séries du BAC, les universités réelles et les filières d'études au Mali.\n\nAvez-vous une question concernant votre orientation ou une université ?";
        }
        break;
      }

      case 'question_orientation':
      default: {
        const isIndecisive = /je (ne )?sais pas|aucune id[eé]e|pas d'id[eé]e|ind[eé]cis|quoi choisir/i.test(norm);
        const isComparison = /compar|diff[eé]ren/i.test(norm);
        const isBourse = /\bbourses?\b|cenou|demi-bourse/i.test(norm);
        const isInscription = /campus ?mali|pr[eé]-?inscription|s'inscrire/i.test(norm);

        if (isBourse) {
          fallbackReply = "Pour la bourse nationale, le CENOU additionne des points :\n\n" +
            "• Moyenne au Bac : 0 à 5 points (5 points à partir de 13,51)\n" +
            "• Années au secondaire : 5 points en 3 ans, 3 en 4 ans, 0 en 5 ans\n" +
            "• +2 points pour les séries scientifiques et techniques (TSE, TSEXP, TSECO, CF, GC…)\n" +
            "• +1 point pour les bachelières, +2 points pour les orphelins\n\n" +
            "6 points donnent une demi-bourse, 7 points et plus la bourse entière.\n\n" +
            "👉 Calcule tes points et vois les pièces à fournir : [Simulateur de bourse](/bourses)";
        } else if (isInscription) {
          fallbackReply = "L'inscription dans les universités publiques se fait sur Campus Mali : création du compte, activation de l'adresse @campusmali.ml, puis trois choix de formation (dont au moins un sans concours ni sélection de dossier).\n\n" +
            "👉 Le guide pas à pas : [S'inscrire sur Campus Mali](/inscription)";
        } else if (isComparison) {
          fallbackReply = "Voici les repères essentiels pour comparer les établissements au Mali :\n\n" +
            "🏛️ Universités Publiques :\n" +
            "• Frais de scolarité très réduits et subventionnés par l'État.\n" +
            "• Orientation nationale via CampusMali et concours officiels.\n" +
            "• Diplômes d'État reconnus.\n\n" +
            "🏢 Universités Privées :\n" +
            "• Frais de scolarité payants (mensuels ou annuels).\n" +
            "• Admissions directes sur dossier et flexibilité des rentrées.\n" +
            "• Encadrement souvent plus restreint.\n\n" +
            "💡 Note : Je ne publie aucun classement subjectif de réputation entre établissements. Vous pouvez consulter directement les fiches des [Universités Privées](/universites/privees) ou [Universités Publiques](/universites/publiques).";
        } else if (isIndecisive) {
          fallbackReply = "Pas de panique ! C'est tout à fait normal d'hésiter pour son orientation 😊.\n\nPour t'aider à y voir plus clair : tu te vois plutôt dans un métier de bureau (Gestion, Droit), un métier scientifique & santé, ou un métier technique sur le terrain ?\n\n👉 Tu peux aussi faire le [test d'orientation en 2 minutes](/test-orientation) ou parcourir les [métiers](/metiers).";
        } else if (relevantUniversities.length > 0) {
          fallbackReply = isParent
            ? "Voici les établissements homologués au Mali qui correspondent à vos critères :\n\n"
            : "Voici les établissements réels qui proposent des formations dans ce domaine :\n\n";

          relevantUniversities.forEach(u => {
            if (u.type === 'publique') {
              fallbackReply += `• [${u.nom}](${u.url}) (Publique)\n`;
              (u.facultes || []).slice(0, 2).forEach(f => {
                fallbackReply += `  🎓 ${f.faculte}\n`;
                if (f.licences.length > 0) fallbackReply += `  📚 ${f.licences.join(', ')}\n`;
                if (f.condition) fallbackReply += `  ✅ Accès : ${f.condition}\n`;
                if (f.frais) fallbackReply += `  💰 Inscription : ${f.frais}\n`;
              });
            } else {
              fallbackReply += `• [${u.nom}](${u.url}) (Privée)\n  📍 ${u.localisation}\n`;
              if (u.contact) fallbackReply += `  📞 ${u.contact}\n`;
            }
          });
          if (relevantUniversities.some(u => u.type === 'privée')) {
            fallbackReply += "\nℹ️ Pour les écoles privées, les frais varient : appelez l'établissement pour connaître le montant exact.";
          }
          fallbackReply += "\n💡 Cliquez sur le nom de l'université pour voir sa fiche complète et ses coordonnées.";
        } else {
          fallbackReply = "Avec plaisir ! Pour te proposer les meilleures universités correspondant exactement à ton profil, quel domaine d'études t'intéresse en priorité (Santé, Informatique, Gestion, Droit, Agronomie) ou quelle est ta série du BAC ?";
        }
        break;
      }
    }

    // Heuristique d'impasse : Si 2 réponses consécutives ont échoué à donner un résultat précis, proposer l'aide humaine
    const unresolvedCount = recentMessages.filter((m: any) => 
      m.role === 'model' && (String(m.content).includes('n\'ai pas trouvé') || String(m.content).includes('Pour te proposer') || String(m.content).includes('précisez'))
    ).length;

    if (unresolvedCount >= 2 && relevantUniversities.length === 0) {
      fallbackReply += "\n\n💬 Besoin d'un accompagnement personnalisé ? Si tu ne trouves pas l'information recherchée, tu peux directement [Contacter l'équipe de support](/about) de Conseil d'Orientation Mali.";
    }

    return NextResponse.json({ reply: fallbackReply, intention, suggestions });
  } catch (error: any) {
    console.error('[COS Chat API Error]:', error);
    return NextResponse.json({
      reply: "Bonjour ! 👋 Je suis **COS**, ton Conseiller d'Orientation au Mali 🎓. N'hésite pas à me poser tes questions sur les universités et séries du BAC !",
      intention: 'salutation',
      suggestions: ['Trouver ma série', 'Universités à Bamako']
    });
  }
}

function getContextualSuggestions(userPrompt: string, intention: string): string[] {
  const norm = normalizeUserQuery(userPrompt);

  const isIndecisive = /je (ne )?sais pas|aucune id[eé]e|pas d'id[eé]e|ind[eé]cis|quoi choisir/i.test(norm);
  if (isIndecisive) {
    return [
      'Métier de bureau (Gestion, Droit)',
      'Scientifique & Santé',
      'Informatique & Nouvelles Tech',
      'Guide des Séries du BAC'
    ];
  }

  if (intention === 'salutation') {
    return [
      'Trouver ma série du BAC',
      'Universités à Bamako',
      'Je ne sais pas quoi choisir',
      'Comparer Public vs Privé'
    ];
  }

  if (intention === 'question_navigation') {
    return [
      'Universités Privées',
      'Universités Publiques',
      'Télécharger l\'application'
    ];
  }

  if (norm.includes('bamako') || norm.includes('ségou') || norm.includes('kayes') || norm.includes('sikasso')) {
    return [
      'Voir les universités privées',
      'Voir les universités publiques',
      'Changer de ville',
      'Découvrir une autre filière'
    ];
  }

  if (norm.includes('tse') || norm.includes('tss') || norm.includes('tll') || norm.includes('tseco')) {
    return [
      'Débouchés de ma série',
      'Universités à Bamako',
      'Filières Santé & Médecine',
      'Filières Informatique & Tech'
    ];
  }

  return [
    'Universités à Bamako',
    'Filières Informatique & Tech',
    'Filières Santé & Médecine',
    'Guide des Séries du BAC'
  ];
}
