# Audit UX/UI complet — Conseil d'Orientation Mali

Date : 21 novembre 2026. Testé en local (`npm run dev`, http://localhost:3000) sur desktop (800 px) et mobile (375 px).
Méthode : simulation de parcours réels d'utilisateurs, lecture du contenu rendu, mesures DOM (hauteur de page, débordements, images cassées), test de l'assistant IA « COS ».

---

## 1. Verdict global

Le site est **visuellement propre et cohérent** (charte bleue, cartes, typographie, mode sombre, fil d'Ariane, assistant IA). Mais il est **construit comme une vitrine pour télécharger l'APK**, alors que les visiteurs viennent chercher une **réponse** : « Avec mon bac X, où m'inscrire, à quelles conditions, combien ça coûte, quand ? ».

Les vraies informations existent (conditions d'accès, frais, licences, débouchés pour les universités publiques ; contacts pour 192 privées), mais elles sont :
- **enfouies** à 4 clics et 20 000 px de défilement ;
- **incomplètes** côté privé (aucune filière, aucun frais, alors que le bouton promet « fiche & filières ») ;
- **noyées** dans du contenu marketing répété (8 boutons « Télécharger » sur l'accueil mobile).

**Note estimée : UI 7/10 — UX / accès à l'information 4/10.**

---

## 2. Simulation des parcours utilisateurs

### Persona A — Aminata, bachelière TSE, veut faire informatique à Bamako (mobile, 3G)

| Étape | Ce qu'elle fait | Résultat | Friction |
|---|---|---|---|
| 1 | Arrive sur l'accueil | Hero « Construisez votre avenir… avec l'IA » | Aucun champ « Quelle est ta série ? ». Le CTA principal est « Télécharger l'Application ». |
| 2 | Clique « Explorer les Universités » | Page hub 3 cartes (Publiques / Privées / Séries) | Elle doit deviner quelle porte ouvrir. |
| 3 | Va dans « Séries du Bac » | 13 séries **par ordre alphabétique** : CF, GC, GCO, GELN… | TSE est **10ᵉ**, les séries les plus fréquentes sont en bas. |
| 4 | Ouvre la fiche TSE | 2 phrases génériques + « Dernière mise à jour : 6 janvier 2024 » | Pas de liste d'universités, pas de matières, pas de privées. Promesse « matières dominantes » non tenue. |
| 5 | « Voir les universités publiques » → TSE/TSEXP | 5 établissements | ✅ Utile. Mais l'ESJ (journalisme) et l'IFM apparaissent pour TSE sans explication. |
| 6 | Ouvre l'USTTB | Fiche très riche : FST, sans concours, 5 000 FCFA, Licence Informatique + débouchés | ✅ **La bonne info existe**… mais page de **26 écrans** sur mobile, sans sommaire ni ancres. |
| 7 | Cherche des privées en informatique | Recherche « informatique » → 12 résultats | La recherche ne porte que sur le **nom/sigle**, pas sur les filières. Aucun filtre par série ou domaine. |
| 8 | Demande à COS : « Bac TSE, 12 de moyenne, informatique à Bamako, où et combien ? » | ~20 s d'attente, puis 10 établissements | Liste les **8 premières privées par ordre alphabétique** (Banque & Micro Finance, Techniciens Socio-Sanitaires…), ignore la moyenne et la question du coût, alors que la réponse (FST, 5 000 FCFA) est dans les données. |

**Résultat : elle trouve l'info en ~6 clics si elle persévère ; la plupart abandonneraient à l'étape 4 ou 8.**

### Persona B — Un parent qui veut appeler une école privée
Accueil → Universités → Privées → recherche par nom → fiche → bouton « Appeler ». ✅ Fonctionne bien (boutons Appeler / WhatsApp / Email / Maps). Freins : la carte affiche « Bamako-Hamdallaye ACI 2000 » alors que l'adresse est « Boulkassoumbougou » (incohérence des données), logo vide ou cassé, champ « Direction / Promoteur » vide.

### Persona C — Lycéen en 2nde/1ère qui hésite sur sa série
Aucun contenu « quelle série choisir selon mes matières fortes / mon métier rêvé ». Les fiches séries ne disent pas vers quoi chaque série mène concrètement. Le parcours « métier → série → filière » n'existe pas.

### Persona D — Bachelier qui veut une bourse
Le « simulateur d'éligibilité bourse CENOU » est mis en avant sur l'accueil, mais **n'existe que dans l'APK**. Aucune page web sur les bourses, les critères ou les dates.

---

## 3. Constats détaillés

### 3.1 Architecture de l'information & navigation
1. **Navigation orientée produit, pas besoin** : Accueil / Télécharger / Universités / Documentation / À propos. Rien pour « Séries du Bac », « Bourses », « Calendrier d'inscription », « Poser une question ».
2. **Pas de recherche globale** (ni dans le header, ni sur l'accueil). C'est le premier réflexe d'un utilisateur qui sait ce qu'il veut.
3. **Deux portes d'entrée concurrentes** vers la même info : `/universites/series/tse` (fiche pauvre) et `/universites/publiques/tse-tsexp` (liste utile). Elles ne se renvoient pas proprement l'une à l'autre.
4. **Groupes de séries discutables** : GCO (Génie Civil Ouvrages) regroupé avec TSECO/CF.
5. **Pages orphelines/doublons** : `/features` n'est pas dans le menu et reprend le contenu de l'accueil ; `/docs` et `/support` se recouvrent (FAQ, installation).
6. **URL sensibles à la casse** : `/universites/series/TSE` → « Série introuvable ». Un élève qui tape l'URL ou un lien partagé en majuscules tombe sur une impasse.
7. **Compteurs incohérents** : « 20 universités publiques » mais 5 + 11 + 10 + 11 = 37 par groupe ; « 190+ » / « 192 » / « plus de 190 » selon les pages.

### 3.2 Page d'accueil
1. **Trop longue** : 12 600 px sur mobile (~15,5 écrans).
2. **Répétitions** : 8 liens « Télécharger » ; les stats « 190+ » apparaissent 3 fois ; le bloc « Téléchargez l'Application Maintenant + prérequis » est dupliqué de `/download`.
3. **Le hero vend l'app au lieu de répondre** : pas de sélecteur de série, pas de recherche, pas de question à COS.
4. **Animations au scroll** : des sections apparaissent vides/délavées pendant le défilement (titre quasi invisible) → impression de page cassée, pénalisant sur mobiles d'entrée de gamme.
5. **Promesses contradictoires** : « Android & iOS » (FeaturesSection) alors qu'il n'y a qu'un APK Android.

### 3.3 Fiches séries
- Contenu minimal (2 phrases), daté de 2024, sans matières, sans débouchés, sans établissements privés, sans lien direct vers les licences.

### 3.4 Fiches universités publiques
- ✅ Contenu le plus précieux du site (conditions, frais, licences, débouchés).
- ❌ Aucune structure de lecture : pas de sommaire des facultés, pas d'accordéons, pas de filtre « je cherche Informatique ».
- ❌ Coquilles provenant des données : « Facculté », « Plolytechnique », « DipLôme d'ÉtAt », « professionneLLe ».
- ❌ Slug cassé : `universit-des-sciences…` (accent supprimé au lieu d'être translittéré).
- ❌ Pas de contacts (téléphone, adresse, site), pas de calendrier d'inscription.

### 3.5 Annuaire des privées
- ❌ **Aucune filière ni frais dans les données** (`universites_privees.json` ne contient que identité/contact/arrêtés), alors que chaque carte dit « Voir la fiche & filières ».
- ❌ Filtre « ville » pollué : une option s'appelle « Décision n°2014-00344/MESRS-SG du 25 mars 2014 », une autre « Non renseignée ».
- ❌ Logos chargés depuis des sites tiers (legrandfrere.africa, em-bamako.com…) : images cassées, texte alt qui s'affiche, lenteur.
- ❌ Libellé brut « Appeler (Tél. : +223…) ».
- ❌ Pagination 11 pages sans tri (pertinence, ville, domaine).

### 3.6 Assistant IA « COS »
- ✅ Bonne idée, bien placé, suggestions rapides utiles.
- ❌ En local `GEMINI_API_KEY` est vide → c'est le **mode de secours** qui répond. Ce mode renvoie les premières écoles par ordre alphabétique, sans rapport avec le domaine demandé. En production, ce mode s'activera dès que Gemini échoue ou atteint son quota : il doit donc être bon lui aussi.
- ❌ ~20 s avant réponse sans indication de progression autre que « COS prépare votre réponse… ».
- ❌ Ne répond pas aux questions de coût/conditions alors que les données publiques les contiennent.

### 3.7 Page Télécharger
Incohérences qui nuisent à la confiance :
- Taille : « ~15 Mo », « 15.2 Mo », « 80 MB », « 35 Mo », « 50 Mo libres ».
- RAM : « 2 GB » puis « 1.5 Go minimum (2 Go conseillé) ».
- Note « ★★★★★ (4.8/5) » sans source.
- Fonctions annoncées non vérifiables sur le web : « Fiches téléchargeables en PDF », « Comparateur de séries côte à côte », « Espace pour conseillers ».

### 3.8 Mobile (375 px)
- ❌ **Débordement horizontal** sur `/universites/privees` (largeur 422 px) et sur les fiches universités (458 px) → le bouton menu (hamburger) est coupé, la page « glisse » latéralement.
- ❌ Header desktop à 800 px : « À propos » sur deux lignes, nom tronqué « Conseil d'Orientati… ».
- ✅ Menu mobile propre, CTA bien dimensionnés.

### 3.9 Confiance & crédibilité
- Dates « Dernière mise à jour » de 2024 affichées en gros → donne une impression d'abandon.
- Pas de sources citées (liens vers les arrêtés ou le ministère).
- Bandeau cookies grand et en bas d'écran au premier affichage (couvre le hero sur mobile).

---

## 4. Plan d'optimisation

Principe directeur : **« Une question → une réponse en moins de 3 clics / 30 secondes »**. Le site doit répondre d'abord, puis proposer l'app comme bonus.

### Phase 1 — Corrections rapides (1 à 3 jours) — impact immédiat

| # | Action | Fichiers concernés |
|---|---|---|
| 1.1 | Corriger le débordement horizontal mobile (cartes privées et fiches) : `min-w-0`, `break-words` / `break-all` sur téléphones, e-mails et sites | `PriveesList.tsx`, `privees/[slug]/page.tsx`, `publiques/[serie]/[universite]/page.tsx` |
| 1.2 | URL de séries insensibles à la casse (redirection `TSE` → `tse`) | `series/[abre]/page.tsx` ou `middleware.ts` |
| 1.3 | Nettoyer les données : villes (sortir la « Décision n°… »), coquilles (Facculté, Plolytechnique, DipLôme…), libellé « Tél. : » | `data/*.json`, `normalizeCity` |
| 1.4 | Corriger le slug (`universit-` → `universite-`) en translittérant les accents, avec redirection 301 des anciennes URL | `lib/utils.ts` (`slugify`) |
| 1.5 | Remplacer « Voir la fiche & filières » par « Voir la fiche & contacts » tant que les filières privées ne sont pas renseignées | `PriveesList.tsx` |
| 1.6 | Héberger les logos localement (ou afficher un monogramme propre si absent) au lieu de liens vers des sites tiers | `scripts/optimize-images.mjs`, `public/` |
| 1.7 | Uniformiser les chiffres (taille APK, RAM, nombre d'établissements, nombre d'universités publiques) depuis une seule source de constantes | `lib/app-links.ts` ou nouveau `lib/site-facts.ts` |
| 1.8 | Retirer la note « 4.8/5 » non sourcée, « Android & iOS », et les fonctions non disponibles | `HeroDownload.tsx`, `FeaturesSection.tsx`, `/download` |
| 1.9 | Ordonner les séries par fréquence (TSE, TSEXP, TSS, TLL, TSECO, TAL, puis séries techniques), ou par groupe « Générales / Techniques » | `series/page.tsx` |
| 1.10 | Supprimer les animations d'apparition qui laissent les sections vides, ou respecter `prefers-reduced-motion` et déclencher plus tôt | sections avec `framer-motion` `whileInView` |

### Phase 2 — Raccourcir le chemin vers l'information (1 à 2 semaines)

| # | Action | Gain attendu |
|---|---|---|
| 2.1 | **Nouveau hero « Je trouve ma formation »** : 2 sélecteurs (« Ma série » + « Domaine : Santé, Informatique, Droit, Gestion… ») + bouton « Voir mes options ». CTA « Télécharger » en secondaire. | L'élève a une réponse dès l'accueil. |
| 2.2 | **Page résultat unique** `/orientation?serie=tse&domaine=informatique` : universités publiques ET privées compatibles, avec conditions, frais et lien vers la fiche. | Fusionne les 2 portes d'entrée (séries / publiques). |
| 2.3 | **Recherche globale** dans le header (universités, facultés, licences, métiers), avec suggestions instantanées côté client (les données sont déjà en JSON). | Un clic pour tout. |
| 2.4 | **Refonte de la navigation** : `Trouver ma formation` · `Universités` (Publiques / Privées) · `Séries du Bac` · `Bourses & Inscriptions` · `Aide` — et l'app en bouton à droite. | Le menu reflète les besoins réels. |
| 2.5 | **Fiches universités publiques** : sommaire collant des facultés (ancres), accordéons par faculté, encadré récapitulatif en tête (« Accès : sans concours · Frais : 5 000 FCFA · 38 licences »), filtre par mot-clé des licences. | Page de 26 écrans → lecture en 1 écran + dépliage. |
| 2.6 | **Fiches séries enrichies** : matières dominantes, top 5 des filières, liste directe des universités publiques et privées compatibles, métiers phares, bouton « Demander à COS pour ma série ». | Une fiche série = point d'entrée complet. |
| 2.7 | **Accueil allégé** : objectif < 6 écrans sur mobile. Une seule section app (avec carrousel), une seule section « Pourquoi nous », supprimer le bloc prérequis (déjà sur `/download`). | -50 % de défilement. |
| 2.8 | Fusionner `/docs` et `/support` en un seul centre d'aide ; rediriger `/features` vers l'accueil ou en faire la page « Fonctionnalités » unique. | Moins de doublons, moins de confusion. |

### Phase 3 — Contenu à forte valeur (2 à 4 semaines)

| # | Action |
|---|---|
| 3.1 | **Page « Bourses »** : critères CENOU, montants, calendrier, et **simulateur d'éligibilité sur le web** (aujourd'hui uniquement dans l'APK). |
| 3.2 | **Calendrier des inscriptions / concours** (dates clés par université) avec bandeau saisonnier sur l'accueil (« Inscriptions USTTB ouvertes jusqu'au … »). |
| 3.3 | **Filières et frais des privées** : collecter au moins domaine(s) + fourchette de frais pour les 50 établissements les plus consultés ; ajouter un filtre « domaine ». |
| 3.4 | **Parcours « Je ne sais pas quoi faire »** : mini-quiz 5 questions (matières préférées, type de métier) → séries/filières recommandées. |
| 3.5 | **Pages métiers** (« Devenir développeur au Mali », « Devenir pharmacien ») → série conseillée → formations → établissements. Très bon pour le SEO. |
| 3.6 | Comparateur 2 à 3 établissements (frais, accès, licences). |
| 3.7 | Dates de mise à jour réelles et sources (arrêtés, ministère) sur chaque fiche. |

### Phase 4 — Assistant COS fiable

| # | Action |
|---|---|
| 4.1 | Améliorer le mode de secours : filtrer réellement par domaine (mots-clés des licences et des noms), par série et par ville ; ne jamais renvoyer une liste alphabétique non filtrée. |
| 4.2 | Répondre aux questions de **frais / conditions** à partir des données publiques (déjà structurées). |
| 4.3 | Afficher la réponse en streaming (mot à mot) pour réduire l'attente perçue ; délai cible < 5 s pour le premier texte. |
| 4.4 | Ouvrir COS depuis les fiches avec le contexte (« Questions sur l'USTTB ? ») et depuis le hero. |
| 4.5 | Journaliser (anonymement) les questions sans bonne réponse pour enrichir les données. |

### Phase 5 — Mesure

- Événements analytics : utilisation du sélecteur série/domaine, recherches sans résultat, clics « Appeler / WhatsApp », questions COS, téléchargements APK.
- Indicateurs cibles : temps jusqu'à la 1ʳᵉ fiche consultée < 30 s ; taux de recherche sans résultat < 10 % ; clics de contact école en hausse ; Core Web Vitals mobile « Bon » (Speed Insights déjà installé).
- Test utilisateur réel : 5 lycéens à Bamako, 3 tâches (« trouve où étudier l'informatique avec ton bac », « trouve combien coûte l'inscription », « appelle une école privée à Kati »).

---

## 5. Priorisation (impact / effort)

| Priorité | Actions |
|---|---|
| **P0 — cette semaine** | 1.1 débordement mobile · 1.3 nettoyage données · 1.5 libellé « filières » · 1.7/1.8 incohérences téléchargement · 4.1 mode de secours COS |
| **P1 — ce mois** | 2.1 hero « Je trouve ma formation » · 2.2 page résultat unique · 2.3 recherche globale · 2.5 fiches publiques lisibles · 2.7 accueil allégé |
| **P2 — trimestre** | 3.1 bourses web · 3.2 calendrier · 3.3 filières privées · 3.4 quiz · 3.5 pages métiers |
