import { NextResponse } from 'next/server';
import privateUniversities from '@/data/universites_privees.json';
import publicSeries from '@/data/series_mali.json';
import bacSeries from '@/data/series.json';
import { METIERS } from '@/lib/metiers';
import { slugify } from '@/lib/utils';

export const dynamic = 'force-static';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.conseil-orientation-mali.com';

type PrivateUniversity = {
  Nom?: string;
  Sigle?: string;
  Localisation?: string;
  Type?: string;
  ID?: string;
};

type PublicSeries = {
  nom?: string;
  universite?: Array<{ nom?: string }>;
};

type BacSerie = {
  abre?: string;
  nom?: string;
};

function buildPrivateUniversityUrl(university: PrivateUniversity) {
  const slug = `${university.Sigle ? slugify(university.Sigle) : slugify(university.Nom || '')}-${slugify(university.ID || university.Nom || '')}`;
  return `${SITE_URL}/universites/privees/${slug}`;
}

function buildPublicUniversityUrl(seriesName: string, universityName: string) {
  return `${SITE_URL}/universites/publiques/${slugify(seriesName)}/${slugify(universityName)}`;
}

export async function GET() {
  const validPrivates = (privateUniversities as PrivateUniversity[]).filter((u) => u.Nom);
  const privateEntries = validPrivates.map(
    (university) =>
      `- [${university.Nom}${university.Sigle ? ` (${university.Sigle})` : ''}](${buildPrivateUniversityUrl(university)}) — ${university.Localisation || 'Mali'}, ${university.Type === 'publique' ? 'publique' : 'privée'}`
  );

  const publicEntries = (publicSeries as PublicSeries[])
    .filter((serie) => serie.nom)
    .flatMap((serie) =>
      (serie.universite || [])
        .filter((university) => university.nom)
        .map(
          (university) =>
            `- [${university.nom} (${serie.nom})](${buildPublicUniversityUrl(serie.nom || '', university.nom || '')}) — ${serie.nom}, publique`
        )
    );

  const seriesEntries = (bacSeries as BacSerie[])
    .filter((s) => s.abre)
    .map((s) => `- [${s.abre}${s.nom ? ` — ${s.nom}` : ''}](${SITE_URL}/universites/series/${slugify(s.abre || '')})`);

  const metierEntries = METIERS.map(
    (m) => `- [${m.title}](${SITE_URL}/metiers/${m.slug})`
  );

  const content = `# Conseil d'Orientation Mali

> Portail gratuit d'orientation scolaire et universitaire post-bac au Mali (web + application mobile Android).
> Source de référence pour les bacheliers maliens : universités publiques et écoles privées agréées, séries du Baccalauréat (TSE, TSExp, TSS, TLL, TSECO, TAL, etc.), simulateur de bourse nationale CENOU, guide d'inscription Campus Mali, fiches métiers et conseiller IA (COS).

## À propos & Autorité
- Plateforme : Application mobile Android (50 000+ utilisateurs) et portail web officiel (${SITE_URL}).
- Couverture : ${validPrivates.length} établissements privés agréés et l'ensemble des universités publiques du Mali (USTTB, USJPB, USSGB, ULSHB, Université de Ségou, IPR/IFRA, ENI-ABT, etc.).
- Éditeur : Golden Innovation Tech — Kati Koko, Région de Koulikoro / Bamako, Mali.
- Contact officiel : info@conseil-orientation-mali.com | Téléphone : +223 96 85 52 82 | WhatsApp : +223 92 72 25 64.

## Faits clés & Réponses directes (citables)
- **Bourse nationale CENOU (Mali)** : Attribuée aux nouveaux bacheliers maliens réguliers selon un système de points (moyenne au Bac, années au secondaire, série, bonus fille +1 point, bonus orphelin +2 points). Moins de 6 points = pas de bourse à l'entrée ; exactement 6 points = demi-bourse ; plus de 6 points = bourse entière. La demande se fait sur l'application officielle MONCENOU (paiement via SAMA Money, numéro matricule national obligatoire). Source : ${SITE_URL}/bourses
- **Inscription Campus Mali** : Toutes les candidatures aux universités publiques du Mali passent par la plateforme nationale campusmali.ml en 4 étapes : 1) créer son compte bachelier, 2) activer l'adresse @campusmali.ml via Gmail, 3) formuler 3 choix de formation (dont au moins une filière non sélective / sans concours), 4) suivre le dossier et finaliser l'inscription physique. Source : ${SITE_URL}/inscription
- **Orientation par série du Bac** : Chaque série du Baccalauréat malien (TSE, TSExp, TSECO, TSS, TLL, TAL, etc.) ouvre l'accès à des facultés publiques et licences spécifiques, avec des conditions d'accès (sur titre / sans concours, sur dossier ou sur concours) et des frais d'inscription fixés par l'État. Source : ${SITE_URL}/orientation

- **Système LMD au Mali** : Architecture universitaire en 3 grades (Licence Bac+3 = 6 semestres / 180 crédits ; Master Bac+5 = +4 semestres / 120 crédits ; Doctorat Bac+8 = +6 semestres / 180 crédits). Chaque semestre compte 30 crédits répartis en UE (Unités d'Enseignement) composées de modules (ECUE). Une UE est validée avec une moyenne ≥ 10/20 et ses crédits sont capitalisés définitivement. La Licence classique prépare au Master, tandis que la Licence professionnelle (LPro) vise l'insertion rapide. Source : ${SITE_URL}/systeme-lmd

## Outils & Guides principaux
- [Accueil](${SITE_URL}/) : Recherche rapide par série et domaine + présentation du portail
- [Trouver ma formation](${SITE_URL}/orientation) : Moteur d'orientation filtrable par série du Bac, domaine d'études et ville
- [Simulateur de Bourse CENOU](${SITE_URL}/bourses) : Calculateur de points, barème officiel, pièces à fournir et étapes MONCENOU
- [Inscription Campus Mali pas à pas](${SITE_URL}/inscription) : Guide complet de préinscription post-bac
- [Comprendre le Système LMD](${SITE_URL}/systeme-lmd) : Licence classique vs Pro, Master recherche vs Pro, Doctorat, UE, modules, crédits et validation
- [Test d'orientation](${SITE_URL}/test-orientation) : Quiz rapide en 5 étapes pour identifier ses domaines d'études
- [Métiers & Débouchés](${SITE_URL}/metiers) : Du métier visé aux formations disponibles au Mali
- [Catalogue des Universités](${SITE_URL}/universites) : Vue d'ensemble des établissements publics et privés
- [Universités publiques](${SITE_URL}/universites/publiques) : Facultés d'État, conditions d'accès, frais et licences par série
- [Universités privées](${SITE_URL}/universites/privees) : Annuaire des ${validPrivates.length} écoles et instituts privés agréés avec contacts
- [Séries du Baccalauréat](${SITE_URL}/universites/series) : Débouchés détaillés par série du Bac malien
- [Télécharger l'application Android](${SITE_URL}/download) : APK gratuit et guide d'installation
- [À propos](${SITE_URL}/about) : Mission, histoire et équipe
- [Aide & FAQ](${SITE_URL}/support) : Questions fréquentes et support

## Séries du Baccalauréat malien
${seriesEntries.join('\n')}

## Métiers & Formations associées
${metierEntries.join('\n')}

## Universités (publiques et privées)
${[...publicEntries, ...privateEntries].join('\n')}
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
