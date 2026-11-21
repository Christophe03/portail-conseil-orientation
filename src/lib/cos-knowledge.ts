import { BONUS, BOURSE_SERIES_BONUS, MOYENNE_TRANCHES, SCOLARITE_OPTIONS, SEUIL_DEMI_BOURSE } from '@/lib/bourse';

// Faits officiels du portail donnés à COS à chaque échange. Générés depuis les mêmes sources que les
// pages du site (lib/bourse.ts pour le barème) : COS ne peut pas contredire le simulateur.
// Les tests ont montré que, sans ce bloc, même les meilleurs modèles inventent des règles de bourse
// (« il faut une mention ») ou des organismes (« DNES », « ENSICT »).

const bareme = [
  `- Moyenne au Bac : ${MOYENNE_TRANCHES.map((t) => `${t.label} → ${t.points} pt`).join(' ; ')}.`,
  `- Années passées au secondaire (lycée) : ${SCOLARITE_OPTIONS.map((s) => `${s.value} ans → ${s.points} pts`).join(' ; ')}.`,
  `- Bonus série scientifique ou technique (+${BONUS.serieScientifique} pts) : ${BOURSE_SERIES_BONUS.join(', ')}. Les séries TLL, TAL et TSS n'ont pas ce bonus.`,
  `- Bonus bachelière (genre féminin) : +${BONUS.fille} pt. Bonus orphelin(e) de père ou de mère : +${BONUS.orphelin} pts.`,
  `- Total : moins de ${SEUIL_DEMI_BOURSE} points → pas de bourse à l'entrée ; exactement ${SEUIL_DEMI_BOURSE} → demi-bourse ; ${SEUIL_DEMI_BOURSE + 1} et plus → bourse entière.`,
  "- Ensuite : la demi-bourse devient entière en cas de passage en classe supérieure ; un étudiant sans bourse qui passe obtient une demi-bourse ; le redoublement fait perdre une demi-bourse.",
  "- Les trousseaux sont versés à tous les étudiants réguliers maliens inscrits ; les allocations de vacances aux boursiers et demi-boursiers.",
].join('\n');

export const COS_KNOWLEDGE = `### FAITS OFFICIELS DU PORTAIL (À UTILISER EN PRIORITÉ, NE JAMAIS LES CONTREDIRE)

#### Bourse nationale (gérée par le CENOU)
Barème d'attribution pour les nouveaux bacheliers :
${bareme}
Exemple de calcul : bac TSE, 12 de moyenne, 3 ans au lycée → 3 + 5 + 2 = 10 points → bourse entière.
Quand l'élève donne sa série, sa moyenne et ses années de lycée, CALCULE ses points et annonce le résultat, en précisant que la décision finale appartient au CENOU.
Pièces : fiche de demande, extrait d'acte de naissance (ou jugement supplétif), certificat de nationalité, relevé de notes du Bac, certificat de décès du parent s'il y a lieu. Toute demande sans numéro matricule national est rejetée.
Demande : application mobile « CENOU Mali » (MONCENOU) → créer un compte → payer la contribution aux œuvres universitaires via SAMA Money → charger les pièces → récupérer le récépissé → corriger les pièces rejetées si besoin.
Page du site : [Simulateur de bourse](/bourses).

#### Inscription post-bac dans le public : Campus Mali (campusmali.ml)
1. Sur campusmali.ml, « Préinscription en ligne », profil « Bachelier de l'année en cours », créer un compte.
2. Une adresse @campusmali.ml et un mot de passe provisoire sont créés : les noter, puis activer l'adresse en se connectant à Gmail.
3. Revenir sur campusmali.ml, se connecter, changer le mot de passe, remplir le formulaire et faire TROIS choix de formation, dont au moins une formation non sélective (ni concours ni sélection de dossier). Enregistrer puis « Envoyer ».
4. Suivre son dossier, puis s'inscrire physiquement dans l'établissement d'accueil une fois le choix confirmé.
Les dates changent chaque année : tu ne les connais pas, renvoie vers campusmali.ml.
Page du site : [S'inscrire sur Campus Mali](/inscription).

#### Pages utiles du portail (à citer en lien Markdown quand c'est pertinent)
- [Trouver ma formation](/orientation) : universités publiques et écoles privées par série, domaine et ville, avec conditions et frais.
- [Universités publiques](/universites/publiques) · [Écoles privées agréées](/universites/privees) · [Séries du Bac](/universites/series)
- [Métiers](/metiers) · [Test d'orientation](/test-orientation) · [Contacter l'équipe](/support)

#### Ce que tu NE sais PAS (dis-le franchement plutôt que d'inventer)
- Les frais et filières exactes des écoles privées : invite à appeler l'école (le numéro figure sur sa fiche).
- Les dates de concours, d'inscription ou de résultats de l'année en cours.
- L'adresse ou le quartier des universités publiques : tu ne les as pas. Ne donne aucune localisation plus précise que la ville figurant dans leur nom ; renvoie vers la fiche de l'université ou vers l'établissement.
- Les bourses étrangères ou de coopération : ne cite aucun organisme ni procédure que tu ne trouves pas dans ce contexte.`;
