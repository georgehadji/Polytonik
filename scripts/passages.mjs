// Runs the real Polytone engine on public-domain passages → src/data/passages.json.
// Usage: node scripts/passages.mjs ../Polytone
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(process.argv[2] ?? '../Polytone');
const { polytonize } = await import(pathToFileURL(join(root, 'engine.mjs')).href);
const lexicon = JSON.parse(readFileSync(join(root, 'lexicon.json'), 'utf8'));

const passages = [
  { id: 'solomos', author: { en: 'D. Solomos, “Hymn to Liberty”, 1823', el: 'Δ. Σολωμός, «Ύμνος εις την Ελευθερίαν», 1823' },
    text: 'Σε γνωρίζω από την κόψη του σπαθιού την τρομερή, σε γνωρίζω από την όψη που με βια μετράει τη γη.' },
  { id: 'makriyannis', author: { en: 'General Makriyannis, Memoirs, 1850', el: 'Στρατηγός Μακρυγιάννης, Απομνημονεύματα, 1850' },
    text: 'Είμαστε εις το εμείς κι όχι εις το εγώ.' },
  { id: 'papadiamantis', author: { en: 'A. Papadiamantis, “Dream on the Wave”, 1900', el: 'Α. Παπαδιαμάντης, «Όνειρο στο κύμα», 1900' },
    text: 'Ήμην πτωχός βοσκός εις τα βουνά. Δεκαεννέα ετών, ήξευρα να διαβάζω το Οκτωήχι και το Ψαλτήρι.' },
];

const out = passages.map((p) => {
  const r = polytonize(p.text, lexicon);
  return { ...p, polytonic: r.text, words: r.tokens.map(({ word, out, status }) => ({ word, out, status })) };
});
writeFileSync('src/data/passages.json', JSON.stringify(out, null, 2));
for (const p of out) console.log(p.id, '\n ', p.text, '\n ', p.polytonic);
