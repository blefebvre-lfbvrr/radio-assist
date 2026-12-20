// Génère docs/REFERENTIEL.md à partir de js/data/referentiel.js (source unique).
// Usage : node tools/build-referentiel.mjs [chemin_sortie]
import { writeFileSync } from 'node:fs';
import * as R from '../js/data/referentiel.js';
import { SOURCES } from '../js/data/sources.js';

const out = process.argv[2] || 'docs/REFERENTIEL.md';
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const val = (v) => typeof v === 'string' ? v : Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : x.doc ? `${x.doc} ${x.page}` : JSON.stringify(x))).join(' · ') : JSON.stringify(v);
const refs = (arr = []) => arr.map((r) => `${r.doc} ${r.page}${r.extrait ? ` : « ${r.extrait} »` : ''}`).join('<br>');
const L = [];
L.push('# Référentiel radio Radio Assist', '');
L.push('Document généré automatiquement depuis `js/data/referentiel.js`. Pour modifier une règle, éditez ce fichier JavaScript puis relancez `node tools/build-referentiel.mjs` et `node tests/run.mjs`.', '');
L.push('> Les repères de page marqués « ≈ » sont estimés (le texte extrait des PDF ne contient pas la pagination). À vérifier sur les documents originaux.', '');
L.push('## Sources', '', '| Id | Document | Version | Rôle | Pagination |', '|---|---|---|---|---|');
for (const s of Object.values(SOURCES)) L.push(`| ${s.id} | ${esc(s.titre)} | ${esc(s.version)} | ${s.role} | ${esc(s.pagination)} |`);
L.push('', '## Règles générales (conventions)', '', '| Id | Thème | Règle | Sources |', '|---|---|---|---|');
for (const c of R.CONVENTIONS) L.push(`| ${c.id} | ${esc(c.theme)} | ${esc(c.regle)} | ${esc(refs(c.sources))} |`);
L.push('', '## Types de messages', '');
for (const [id, t] of Object.entries(R.TYPES)) {
  L.push(`### ${t.label} (\`${id}\`)`, '');
  L.push(`- Mode : ${t.mode}${t.nonDocumente ? ' · **format non documenté, proposé par analogie (à valider)**' : ''}`);
  if (t.requis?.length) L.push(`- Informations requises : ${t.requis.join(', ')}`);
  if (t.corps) L.push(`- Corps du message : \`${t.corps}\``);
  L.push('- Tours de parole :');
  t.tours.forEach((tr, i) => L.push(`  ${i + 1}. ${tr.who === 'moi' ? '**Moi**' : '_Correspondant (attendu)_'} (${tr.role}) : \`${tr.tpl}\``));
  if (t.notes?.length) L.push(`- Notes : ${[].concat(t.notes).join(' ; ')}`);
  L.push(`- Sources : ${refs(t.sources) || 'aucune'}`, '');
}
L.push('## Vocabulaire', '', '| Terme | Sens |', '|---|---|');
for (const [k, v] of Object.entries(R.VOCABULAIRE)) L.push(`| ${esc(k)} | ${esc(val(v))} |`);
L.push('', '## Alphabet phonétique (graphie du mémo)', '', Object.entries(R.ALPHABET).map(([k, v]) => `${k} = ${v}`).join(' · '), '');
L.push('## Épellation des chiffres', '', R.CHIFFRES.map((c, i) => `${i} : ${c}`).join(' · '), '');
L.push('## Canaux', '', '| Canal | Usage |', '|---|---|');
for (const c of R.CANAUX) L.push(`| ${esc(c.num ?? c.canal ?? c.n ?? '')} | ${esc(c.usage ?? c.nom ?? JSON.stringify(c))} |`);
L.push('', '## Indicatifs connus', '', '| Indicatif | Détail |', '|---|---|');
for (const [k, v] of Object.entries(R.INDICATIFS_CONNUS)) L.push(`| ${esc(k)} | ${esc(val(v))} |`);
L.push('', '## Analyse des quiz (Diapo Paris 13)', '', '| Question | Repère | Statut | Texte | Remarque |', '|---|---|---|---|---|');
for (const q of R.QUIZ) L.push(`| ${q.q} | ${esc(q.page)} | ${esc(q.statut)} | ${esc(q.texte)} | ${esc(q.remarque)} |`);
L.push('', '## Contradictions et points à valider par un humain', '', '| Id | Sujet | Version A | Version B | Choix retenu dans l\'app | À valider |', '|---|---|---|---|---|---|');
for (const x of R.CONTRADICTIONS) L.push(`| ${x.id} | ${esc(x.sujet)} | ${esc(x.a)} | ${esc(x.b)} | ${esc(x.choix)} | ${x.validation ? 'Oui' : 'Non'} |`);
writeFileSync(out, L.join('\n') + '\n');
console.log(`Écrit ${out} (${L.length} lignes)`);
