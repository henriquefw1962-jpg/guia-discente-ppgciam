// Converte o texto simples dos arquivos de conteúdo em HTML.
// Marcações aceitas dentro dos textos:
//   **negrito**   *itálico*   [texto](endereço)   {art:Art. 54}   {prazo:até 5 meses}   {b:título}   {peq:texto pequeno}   {br}
// Links que começam com http abrem em nova aba. Todo o resto do texto é protegido (nada vira HTML sem querer).

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const escAttr = (s) => esc(s).replace(/"/g, '&quot;');

const CHAVES = { art: (x) => `<span class="art">${x}</span>`, prazo: (x) => `<span class="prazo">${x}</span>`, b: (x) => `<b>${x}</b>`, peq: (x) => `<small>${x}</small>` };

// Acha o fecho correspondente de uma chave "{...}" respeitando chaves aninhadas.
function fechaChave(s, i) { let n = 0; for (let k = i; k < s.length; k++) { if (s[k] === '{') n++; else if (s[k] === '}' && --n === 0) return k; } throw new Error('Chave sem fechamento em: ' + s); }
function fechaColchete(s, i) { let n = 0; for (let k = i; k < s.length; k++) { if (s[k] === '[') n++; else if (s[k] === ']' && --n === 0) return k; } throw new Error('Colchete sem fechamento em: ' + s); }

export function inline(s) {
  s = String(s ?? '');
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '*' && s[i + 1] === '*') { const j = s.indexOf('**', i + 2); if (j < 0) throw new Error('** sem fechamento em: ' + s); out += `<strong>${inline(s.slice(i + 2, j))}</strong>`; i = j + 2; continue; }
    if (c === '*') { const j = s.indexOf('*', i + 1); if (j < 0) throw new Error('* sem fechamento em: ' + s); out += `<em>${inline(s.slice(i + 1, j))}</em>`; i = j + 1; continue; }
    if (c === '[') {
      const j = fechaColchete(s, i); if (s[j + 1] !== '(') throw new Error('Link sem (endereço) em: ' + s);
      const f = s.indexOf(')', j + 2), href = s.slice(j + 2, f), ext = /^https?:/.test(href);
      out += `<a href="${escAttr(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${inline(s.slice(i + 1, j))}</a>`; i = f + 1; continue;
    }
    if (c === '{') {
      const j = fechaChave(s, i), corpo = s.slice(i + 1, j);
      if (corpo === 'br') out += '<br>';
      else { const k = corpo.indexOf(':'), nome = corpo.slice(0, k); if (!CHAVES[nome]) throw new Error('Marcação desconhecida {' + corpo.slice(0, 20) + '} em: ' + s); out += CHAVES[nome](inline(corpo.slice(k + 1))); }
      i = j + 1; continue;
    }
    let j = i + 1; while (j < s.length && !'*[{'.includes(s[j])) j++;
    out += esc(s.slice(i, j)); i = j;
  }
  return out;
}
