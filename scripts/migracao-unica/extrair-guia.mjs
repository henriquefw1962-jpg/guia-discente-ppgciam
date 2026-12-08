// Etapa única da Fase 2: lê legado/guia-*.html e escreve o conteúdo como dados (JSON provisório).
// Uso: node scripts/extrair-guia.mjs
import { chromium } from 'playwright';
import fs from 'node:fs';
import { servir } from '../servidor.mjs';

const { srv, url } = await servir('legado');
const nav = await chromium.launch();
fs.mkdirSync('scripts/migracao-unica/extraido', { recursive: true });

for (const nivel of ['mestrado', 'doutorado']) {
  const pg = await nav.newPage();
  await pg.goto(`${url}/guia-${nivel}.html`);
  const dados = await pg.evaluate(() => {
    const brutos = [];
    const proibido = /[*\[\]{}]/;
    // ---- texto em linha -> mini-marcação ----
    function inl(no) {
      let s = '';
      for (const n of no.childNodes) {
        if (n.nodeType === 3) { if (proibido.test(n.textContent)) throw new Error('caractere reservado em: ' + n.textContent.slice(0, 60)); s += n.textContent.replace(/\s+/g, ' '); continue; }
        if (n.nodeType !== 1) continue;
        const t = n.tagName.toLowerCase(), c = n.className;
        if (t === 'strong') s += '**' + inl(n) + '**';
        else if (t === 'em') s += '*' + inl(n) + '*';
        else if (t === 'a' && !c) {
          const ext = n.getAttribute('target') === '_blank';
          if (ext !== /^https?:/.test(n.getAttribute('href')) || (ext && n.getAttribute('rel') !== 'noopener') || n.attributes.length !== (ext ? 3 : 1)) throw new Error('link atípico: ' + n.outerHTML);
          s += '[' + inl(n) + '](' + n.getAttribute('href') + ')';
        }
        else if (t === 'span' && c === 'art') s += '{art:' + inl(n) + '}';
        else if (t === 'span' && c === 'prazo') s += '{prazo:' + inl(n) + '}';
        else if (t === 'b' && !c) s += '{b:' + inl(n) + '}';
        else if (t === 'small' && !c) s += '{peq:' + inl(n) + '}';
        else if (t === 'br') s += '{br}';
        else throw new Error('tag em linha não prevista: ' + n.outerHTML.slice(0, 120));
      }
      return s;
    }
    const L = (x) => inl(x).replace(/^ +| +$/g, '');
    // item de lista: separa a fonte final (span.art no fim) do texto
    function item(li) {
      const sub = [...li.children].find((c) => c.tagName === 'UL' || c.tagName === 'OL');
      if (sub) {
        const idx = [...li.childNodes].indexOf(sub);
        const resto = [...li.childNodes].slice(idx + 1);
        const clone = li.cloneNode(true); const sc = clone.querySelector(sub.tagName.toLowerCase()); while (sc.nextSibling) clone.removeChild(sc.nextSibling); clone.removeChild(sc);
        const frag = document.createElement('div'); resto.forEach((n) => frag.appendChild(n.cloneNode(true)));
        return { texto: L(clone), depois: frag.textContent.trim() ? L(frag) : undefined, sub: { tipo: sub.tagName === 'OL' ? 'passos-' + (sub.className || 'simples') : 'ul', estilo: sub.className || 'simples', itens: lista(sub) } };
      }
      const filhos = [...li.childNodes].filter((n) => !(n.nodeType === 3 && !n.textContent.trim()));
      const ult = filhos[filhos.length - 1];
      if (ult && ult.nodeType === 1 && ult.tagName === 'SPAN' && ult.className === 'art' && filhos.length > 1) {
        const clone = li.cloneNode(true); clone.removeChild(clone.lastElementChild);
        return { texto: L(clone), fonte: L(ult) };
      }
      return { texto: L(li) };
    }
    function lista(el) {
      if ([...el.children].some((c) => c.tagName !== 'LI')) throw new Error('lista com filho não-li');
      const ruim = [...el.querySelectorAll(':scope > li')].find((l) => l.querySelector('p,div')); if (ruim) throw new Error('lista aninhada: ' + ruim.outerHTML.slice(0, 300));
      return [...el.children].map(item);
    }
    function tabela(div) {
      const t = div.querySelector('table'), r = { tipo: 'tabela', empilhada: t.className === 'stack' };
      if (t.className && t.className !== 'stack') throw new Error('classe de tabela: ' + t.className);
      r.legenda = L(t.querySelector('caption'));
      r.colunas = [...t.querySelectorAll('thead th')].map(L);
      r.linhas = [...t.querySelectorAll('tbody tr')].map((tr) => [...tr.children].map((c) => {
        const o = { texto: L(c) };
        if (c.tagName === 'TH') { if (c.getAttribute('scope') !== 'row') throw new Error('th sem scope=row'); o.cabecalho = true; }
        if (c.className === 'n') o.numero = true; else if (c.className) throw new Error('classe de célula: ' + c.className);
        return o;
      }));
      return r;
    }
    function bloco(el) {
      const t = el.tagName, c = el.className;
      if (t === 'H3' && !c) return { tipo: 'subtitulo', texto: L(el) };
      if (t === 'P' && !c) return { tipo: 'p', texto: L(el) };
      if (t === 'P' && c === 'base') return { tipo: 'base', texto: L(el) };
      if (t === 'P' && c === 'gerar-box') { const a = el.querySelector('a'); return { tipo: 'gerar', texto: L(a), href: a.getAttribute('href'), nota: L(el.querySelector('span')) }; }
      if (t === 'UL' && (c === 'check' || !c)) return { tipo: 'lista', estilo: c || 'simples', itens: lista(el) };
      if (t === 'SPAN' && c === 'art') return { tipo: 'fonte', texto: L(el) };
      if (t === 'OL' && c === 'linha') return { tipo: 'linha', itens: [...el.children].map((li) => {
        const clone = li.cloneNode(true), p = clone.querySelector(':scope > .prazo'), b = clone.querySelector(':scope > b');
        const o = {}; if (p) { o.prazo = L(p); p.remove(); } o.titulo = L(b); b.remove();
        return Object.assign(o, item(clone)); }) };
      if (t === 'OL' && c === 'passos') return { tipo: 'passos', itens: lista(el) };
      if (t === 'DIV' && c === 'tab') return tabela(el);
      if (t === 'DETAILS' && c === 'faq') {
        const s = el.querySelector('summary'), r = el.querySelector('div.r');
        if (el.children.length !== 2) throw new Error('faq atípico');
        const emBloco = [...r.children].some((x) => ['P', 'UL', 'OL', 'DIV', 'TABLE', 'H3'].includes(x.tagName));
        if (emBloco) { if ([...r.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) throw new Error('texto solto junto de blocos na resposta'); return { tipo: 'faq', pergunta: L(s), blocos: [...r.children].map(bloco) }; }
        return { tipo: 'faq', pergunta: L(s), ...item(r) };
      }
      if (t === 'DIV' && ['box', 'dica', 'atencao', 'destaque'].includes(c)) return { tipo: 'caixa', variante: c, blocos: [...el.children].map(bloco) };
      if (t === 'DIV' && c === 'grid2') return { tipo: 'grade', blocos: [...el.children].map(bloco) };
      brutos.push(el.outerHTML.slice(0, 160));
      return { tipo: 'html', html: el.outerHTML };
    }
    // ---- documento ----
    const main = document.querySelector('main');
    const sec = [...main.querySelectorAll(':scope > section.topico')];
    const cartoes = [...main.querySelectorAll('#cards li')].map((li) => {
      const a = li.querySelector('a'), ext = a.getAttribute('target') === '_blank';
      return { chaves: li.getAttribute('data-k'), href: a.getAttribute('href'), externo: ext, quero: L(a.querySelector('.q')), titulo: L(a.querySelector('.t')), descricao: L(a.querySelector('.d')) };
    });
    const secoes = sec.map((s) => {
      const h2 = s.querySelector(':scope > h2'), q = h2.querySelector('.q');
      const out = { id: s.id, aria: s.getAttribute('aria-labelledby'), hid: h2.id, quero: L(q), titulo: h2.textContent.replace(q.textContent, '').trim(), resumo: null, blocos: [] };
      for (const el of [...s.children].slice(1)) {
        if (el.tagName === 'P' && el.className === 'resumo') { out.resumo = L(el); continue; }
        if (el.tagName === 'FORM' || el.id === 'resultado') { out.calculadora = true; continue; }
        out.blocos.push(bloco(el));
      }
      return out;
    });
    const hq = main.querySelector(':scope > h2.quero:not(#indice)');
    const perguntas = { margemTopo: hq ? hq.style.marginTop : null, titulo: hq ? hq.textContent.trim() : null, quero: hq && hq.querySelector('.q') ? L(hq.querySelector('.q')) : null, itens: [...main.querySelectorAll(':scope > details.faq')].map(bloco) };
    const rod = document.querySelector('footer.rodape .wrap');
    const rodape = { titulo: rod.querySelector('h2').textContent.trim(), normas: [...rod.querySelectorAll(':scope > ul > li')].map((li) => L(li)), paragrafos: [...rod.querySelectorAll(':scope > p')].map(L), topo: rod.querySelector('.topo-link').textContent.trim() };
    const aviso = main.querySelector('.aviso');
    return {
      apresentacao: L(document.querySelector('header .wrap > p:not(.eyebrow)')),
      titulo: document.title, descricao: document.querySelector('meta[name=description]').content,
      h1: document.querySelector('header h1').textContent.trim(), emblema: document.querySelector('header .nivel').textContent.trim(),
      avisoTexto: L((() => { const c = aviso.cloneNode(true); c.querySelector('small').remove(); c.querySelector('br').remove(); return c; })()),
      atualizacao: aviso.querySelector('#dataAtualizacao').textContent, versao: aviso.querySelector('small').textContent.replace(/^[^·]*·\s*/, ''),
      cartoes, secoes, perguntas, rodape, brutos,
      outrosFilhosDoMain: [...main.children].map((c) => c.tagName + '.' + c.className + '#' + c.id).filter((x) => !/^SECTION/.test(x)),
    };
  });
  fs.writeFileSync(`scripts/migracao-unica/extraido/${nivel}.json`, JSON.stringify(dados, null, 1));
  console.log(nivel, 'seções:', dados.secoes.length, 'cartões:', dados.cartoes.length, 'html bruto:', dados.brutos.length, dados.brutos);
  console.log('  outros filhos do main:', dados.outrosFilhosDoMain.join(' | '));
  await pg.close();
}
await nav.close(); srv.close();
