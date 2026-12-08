// Confere os links do site gerado (pasta dist): páginas, âncoras (#id), imagens, CSS e scripts.
// Links externos (http...) só são listados; não são testados, para o script funcionar sem internet.
// Uso: node scripts/links.mjs [pasta]   (padrão: dist)
import fs from 'node:fs';
import path from 'node:path';

const pasta = process.argv[2] || 'dist';
const paginas = fs.readdirSync(pasta).filter((f) => f.endsWith('.html'));
const ids = {};
for (const p of paginas) ids[p] = new Set([...fs.readFileSync(path.join(pasta, p), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const problemas = [], externos = new Set();
let total = 0;
for (const p of paginas) {
  const html = fs.readFileSync(path.join(pasta, p), 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const alvo = m[1];
    if (!alvo || alvo.startsWith('mailto:') || alvo.startsWith('data:') || alvo.startsWith('javascript:')) continue;
    if (/^https?:/.test(alvo)) { externos.add(alvo); continue; }
    total++;
    const [arq, ancora] = alvo.split('#');
    const destino = arq === '' ? p : arq.split('?')[0];
    if (!fs.existsSync(path.join(pasta, destino))) { problemas.push(`${p}: arquivo não existe: ${alvo}`); continue; }
    if (ancora && destino.endsWith('.html') && !ids[destino]?.has(ancora)) problemas.push(`${p}: âncora não existe: ${alvo}`);
  }
}
console.log(`${paginas.length} páginas, ${total} links internos conferidos, ${externos.size} endereços externos (não testados).`);
if (process.argv.includes('--externos')) console.log([...externos].sort().join('\n'));
if (problemas.length) { console.log('\nPROBLEMAS:\n' + problemas.join('\n')); process.exit(1); }
console.log('Nenhum link interno quebrado.');
