// Sources documentaires du référentiel radio.
// La pagination exacte des deux PDF n'a pas pu être extraite automatiquement :
// les références « p. » / « diapo » marquées ≈ sont estimées à partir de l'ordre
// du contenu et doivent être vérifiées sur les documents originaux.

export const SOURCES = {
  MEMO: {
    id: 'MEMO',
    titre: 'Memo Message Radio.pdf',
    version: 'v1.0.10 (v1.0 novembre 2022), Protection Civile Paris Seine',
    role: 'principal',
    pagination: 'Mémo recto/verso. Repère = rubrique du mémo (pagination non extraite).',
  },
  DIAPO: {
    id: 'DIAPO',
    titre: 'Radio - Diapo - Paris 13.pdf',
    version: '2023-03, mise à jour manœuvre mai 2026 (14/05/2026)',
    role: 'principal',
    pagination: 'Numéros de diapositive estimés (≈) par comptage du contenu extrait.',
  },
  EVAC: {
    id: 'EVAC',
    titre: 'Mémo Chef Évacuation V2.0.pdf',
    version: 'novembre 2025',
    role: 'contexte',
    pagination: 'Fiche recto/verso. Repère = rubrique.',
  },
  COND: {
    id: 'COND',
    titre: 'Support formation conducteur VL - VTP - VTU - Version 2021 2.pptx',
    version: '2021, mise à jour janvier 2023',
    role: 'contexte',
    pagination: 'Numéros de diapositive imprimés sur les diapos (lus dans le texte extrait).',
  },
};

export function ref(doc, page, extrait) {
  return { doc, page, extrait };
}

export function formatRef(r) {
  const s = SOURCES[r.doc];
  return `${s ? s.titre : r.doc} — ${r.page}`;
}
