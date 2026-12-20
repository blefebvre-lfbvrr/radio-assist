// Exécute la batterie de scénarios et produit un rapport (console + JSON + Markdown).
// Usage : node tests/run.mjs [--md docs/RAPPORT-TESTS.md] [--only S01]
import { processTranscript } from '../js/engine/index.js';
import { SCENARIOS, DEFAULT } from './scenarios.js';
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const mdPath = args.includes('--md') ? args[args.indexOf('--md') + 1] : null;
const verbose = args.includes('-v');

let pass = 0, fail = 0;
const rows = [];
const times = [];
for (const sc of SCENARIOS) {
  if (only && sc.id !== only) continue;
  const settings = sc.settings ?? DEFAULT;
  const r = processTranscript(sc.say, settings);
  times.push(r.ms);
  const spoken = r.turns.filter((t) => t.who === 'moi').map((t) => t.text).join(' | ');
  const errs = [];
  if (sc.type && r.typeId !== sc.type) errs.push(`type ${r.typeId} ≠ ${sc.type}`);
  for (const h of sc.has || []) if (!spoken.includes(h)) errs.push(`manque « ${h} »`);
  for (const n of sc.not || []) if (spoken.includes(n)) errs.push(`contient « ${n} »`);
  for (const a of sc.ask || []) if (!r.questions.some((q) => q.slot === a)) errs.push(`question « ${a} » absente`);
  for (const w of sc.warn || []) if (!r.warnings.some((x) => x.kind === w)) errs.push(`avertissement « ${w} » absent`);
  for (const s of sc.suggest || []) if (!r.suggestions.some((x) => x.id === s)) errs.push(`suggestion « ${s} » absente`);
  if (!sc.suggest?.includes('urgent') && r.suggestions.some((x) => x.id === 'urgent') && sc.type !== 'prise_en_charge') { /* toléré */ }
  if (!r.fidelity.ok) errs.push('fidélité : ' + r.fidelity.checks.filter((c) => !c.ok).map((c) => `${c.label} (${c.detail})`).join(' ; '));
  const ok = errs.length === 0;
  ok ? pass++ : fail++;
  rows.push({ sc, r, spoken, errs, ok });
  if (!ok || verbose) {
    console.log(`${ok ? '✓' : '✗'} ${sc.id} ${sc.cat} → ${r.typeId} (${r.ms} ms)`);
    if (!ok || verbose) {
      console.log('   dictée  : ' + sc.say);
      for (const t of r.turns) console.log(`   ${t.who === 'moi' ? '>>' : ' ~'} ${t.text}`);
      if (r.questions.length) console.log('   Q: ' + r.questions.map((q) => q.slot).join(', '));
      if (r.warnings.length) console.log('   !: ' + r.warnings.map((w) => w.kind).join(', '));
      for (const e of errs) console.log('   ✗ ' + e);
    }
  }
}
const avg = times.reduce((a, b) => a + b, 0) / (times.length || 1);
const max = Math.max(...times);
console.log(`\n${pass}/${pass + fail} scénarios réussis · traitement moyen ${avg.toFixed(1)} ms · max ${max.toFixed(1)} ms (Node ${process.version})`);

if (mdPath) {
  const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  let md = `# Rapport des scénarios de test du moteur\n\nGénéré le ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC par \`node tests/run.mjs\`.\n\n`;
  md += `**Résultat : ${pass}/${pass + fail} scénarios réussis.** Temps de traitement du moteur : moyenne ${avg.toFixed(1)} ms, maximum ${max.toFixed(1)} ms (Node ${process.version}, conteneur Linux ; à mesurer sur iPhone).\n\n`;
  md += `Configuration par défaut : émetteur « ${DEFAULT.emet} », destinataire « ${DEFAULT.dest} », dispositif « ${DEFAULT.dispositif} ».\n\n`;
  md += `Chaque scénario vérifie automatiquement : le type de message, les formulations attendues, l'absence d'éléments inventés, les questions posées pour les informations manquantes, les avertissements, et le contrôle de fidélité (chiffres, preuves, négations, incertitudes, données nominatives, urgence non déclenchée seule).\n\n`;
  for (const { sc, r, errs, ok } of rows) {
    md += `## ${ok ? '✅' : '❌'} ${sc.id} · ${sc.cat}\n\n`;
    md += `- **Dictée** : « ${esc(sc.say || '(vide)')} »\n`;
    md += `- **Type** : ${r.label} (\`${r.typeId}\`)${sc.settings ? ` · config : ${esc(JSON.stringify(sc.settings))}` : ''}\n`;
    const ex = r.extracted;
    const facts = [];
    for (const k of ['sexe', 'age', 'uv', 'quand', 'bilan', 'devenir', 'hopital', 'canal', 'reception', 'ambiance', 'motifDemande']) if (ex[k]) facts.push(`${k} = ${ex[k].value}${ex[k].status !== 'ok' ? ` (${ex[k].status})` : ''}`);
    for (const k of ['etat', 'motifs', 'circonstances', 'gestes', 'lieux']) if (ex[k].length) facts.push(`${k} = ${ex[k].map((x) => x.value + (x.status !== 'ok' ? ` (${x.status})` : '')).join(' ; ')}`);
    if (ex.moyens.length) facts.push(`moyens = ${ex.moyens.map((m) => m.value).join(', ')}`);
    md += `- **Extrait** : ${facts.length ? esc(facts.join(' · ')) : '—'}\n`;
    md += `- **Message** :\n`;
    for (const t of r.turns) md += `  - ${t.who === 'moi' ? '🎙️' : '_(attendu)_'} ${esc(t.text)}\n`;
    if (r.questions.length) md += `- **Questions** : ${r.questions.map((q) => q.q).join(' · ')}\n`;
    if (r.warnings.length) md += `- **Avertissements** : ${esc(r.warnings.map((w) => w.text).join(' · '))}\n`;
    if (r.suggestions.length) md += `- **Suggestions** : ${r.suggestions.map((s) => s.label).join(' · ')}\n`;
    md += `- **Règles** : ${r.sources.map((s) => `${s.doc} ${s.page}`).join(' ; ')}\n`;
    md += `- **Fidélité** : ${r.fidelity.checks.map((c) => `${c.ok ? '✓' : '✗'} ${c.label}`).join(' · ')}\n`;
    if (errs.length) md += `- **Écarts** : ${esc(errs.join(' ; '))}\n`;
    md += '\n';
  }
  writeFileSync(mdPath, md);
  console.log('Rapport écrit : ' + mdPath);
}
process.exit(fail ? 1 : 0);
