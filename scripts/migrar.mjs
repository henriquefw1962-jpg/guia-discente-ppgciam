// Migração única: legado/*.html -> src/pages (HTML) + src/styles (CSS) + src/pages/*.js + public/img.
// Não altera nada em legado/. Pode ser rodado de novo (sobrescreve a saída).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const LEG = 'legado', PAG = 'src/pages', EST = 'src/styles', GER = 'src/generators', IMG = 'public/img';
for (const d of [PAG, EST, GER, IMG]) fs.mkdirSync(d, { recursive: true });
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);

const paginas = fs.readdirSync(LEG).filter((f) => f.endsWith('.html')).map((f) => f.replace('.html', ''));
const logos = {}; // hash -> {nome, b64}
const cssPorHash = {};
const nomeCss = (p) => (p.startsWith('guia-') ? 'guia' : p);

for (const p of paginas) {
  let html = fs.readFileSync(`${LEG}/${p}.html`, 'utf8');

  // 1) CSS
  const estilos = [];
  html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (_, css) => { estilos.push(css); return estilos.length === 1 ? '@@CSS@@' : ''; });
  if (estilos.length) {
    const css = estilos.join('\n');
    const nome = nomeCss(p);
    if (cssPorHash[nome] && cssPorHash[nome] !== hash(css)) throw new Error(`CSS dos guias difere (${p})`);
    cssPorHash[nome] = hash(css);
    fs.writeFileSync(`${EST}/${nome}.css`, css.replace(/^\n+/, '') + '\n');
    html = html.replace('@@CSS@@', `<link rel="stylesheet" href="../styles/${nome}.css">`);
  }

  // 2) Scripts
  let n = 0, js = null, imports = [];
  html = html.replace(/<script>([\s\S]*?)<\/script>/g, (_, code) => {
    n++;
    if (code.length > 400000 && /PDFLib|pdf-lib/.test(code)) return '@@LIB@@'; // pdf-lib embutida
    js = code; return '@@JS@@';
  });
  html = html.replace(/\s*@@LIB@@/g, '');
  if (js) {
    // pdf-lib vira dependência do npm
    if (/var PL=window\.PDFLib;/.test(js)) { js = js.replace('var PL=window.PDFLib;', ''); imports.push("import * as PL from 'pdf-lib';"); }
    // logos usados no gerador (base64 puro)
    const mp = js.match(/LOGO_P="([A-Za-z0-9+/=]+)"/), mu = js.match(/LOGO_U="([A-Za-z0-9+/=]+)"/);
    if (mp && mu) {
      logos.P = mp[1]; logos.U = mu[1];
      js = js.replace(`"${mp[1]}"`, 'LOGO_P_B64').replace(`"${mu[1]}"`, 'LOGO_U_B64');
      imports.push("import { LOGO_P_B64, LOGO_U_B64 } from '../generators/logos.js';");
    }
    // logos do gerador de banca (data URI dentro do JS)
    js = js.replace(/"data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/g, (m, b) => { logos['x' + hash(b)] = b; return `"data:image/jpeg;base64,"+LOGOS_X["${hash(b)}"]`; });
    if (js.includes('LOGOS_X')) imports.push("import { LOGOS_X } from '../generators/logos.js';");
    fs.writeFileSync(`${PAG}/${p}.js`, (imports.length ? imports.join('\n') + '\n' : '') + js.replace(/^\n+/, '').trim() + '\n');
    html = html.replace('@@JS@@', `<script type="module" src="./${p}.js"></script>`);
  }

  // 3) Imagens em base64 no HTML -> arquivos
  html = html.replace(/(<img[^>]*?src=")data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"/g, (m, pre, b) => {
    const h = hash(b);
    const bin = Buffer.from(b, 'base64');
    const nome = `logo-${h}.jpg`;
    fs.writeFileSync(`${IMG}/${nome}`, bin);
    return `${pre}img/${nome}"`;
  });

  fs.writeFileSync(`${PAG}/${p}.html`, html);
  console.log(`${p}: ${(fs.statSync(`${LEG}/${p}.html`).size / 1024).toFixed(0)} KB -> ${(fs.statSync(`${PAG}/${p}.html`).size / 1024).toFixed(0)} KB`);
}

// módulo de logos compartilhado (um só, em vez de 4 cópias)
const extra = Object.entries(logos).filter(([k]) => k.startsWith('x'));
let mod = `// Logos em base64 usados pelos geradores (uma única cópia). Fase 3: avaliar trocar por arquivos em public/.\nexport const LOGO_P_B64 = "${logos.P}";\nexport const LOGO_U_B64 = "${logos.U}";\n`;
mod += `export const LOGOS_X = {\n${extra.map(([k, b]) => `  "${k.slice(1)}": "${b}"`).join(',\n')}\n};\n`;
fs.writeFileSync(`${GER}/logos.js`, mod);
console.log('logos extras (banca):', extra.length);
