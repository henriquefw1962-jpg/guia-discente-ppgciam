// Monta a página de um Guia do Discente a partir dos dados de conteúdo.
import { inline, esc, escAttr } from './inline.js';
import { calculadoraHtml } from './calculadora.js';

const comFonte = (o) => inline(o.texto) + (o.fonte ? ` <span class="art">${inline(o.fonte)}</span>` : '');

function lista(tag, classe, itens) {
  return `<${tag}${classe && classe !== 'simples' ? ` class="${classe}"` : ''}>` + itens.map((it) => {
    let h = inline(it.texto) + (it.fonte && !it.sub ? ` <span class="art">${inline(it.fonte)}</span>` : '');
    if (it.sub) h += lista(it.sub.tipo === 'ul' ? 'ul' : 'ol', it.sub.estilo, it.sub.itens) + (it.depois ? inline(it.depois) : '');
    return `<li>${h}</li>`;
  }).join('') + `</${tag}>`;
}

const BLOCOS = {
  subtitulo: (b) => `<h3>${inline(b.texto)}</h3>`,
  p: (b) => `<p>${inline(b.texto)}</p>`,
  base: (b) => `<p class="base">${inline(b.texto)}</p>`,
  fonte: (b) => `<span class="art">${inline(b.texto)}</span>`,
  gerar: (b) => `<p class="gerar-box"><a class="gerar" href="${escAttr(b.href)}" target="_blank" rel="noopener">${inline(b.texto)}</a><span>${inline(b.nota)}</span></p>`,
  lista: (b) => lista('ul', b.estilo, b.itens),
  passos: (b) => lista('ol', 'passos', b.itens),
  linha: (b) => '<ol class="linha">' + b.itens.map((it) => `<li>${it.prazo ? `<span class="prazo">${inline(it.prazo)}</span>` : ''}<b>${inline(it.titulo)}</b>${comFonte(it)}</li>`).join('') + '</ol>',
  tabela: (b) => `<div class="tab"><table${b.empilhada ? ' class="stack"' : ''}><caption>${inline(b.legenda)}</caption><thead><tr>${b.colunas.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>` +
    b.linhas.map((l) => '<tr>' + l.map((c) => (c.cabecalho ? `<th scope="row">${inline(c.texto)}</th>` : `<td${c.numero ? ' class="n"' : ''}>${inline(c.texto)}</td>`)).join('') + '</tr>').join('') + '</tbody></table></div>',
  faq: (b) => `<details class="faq"><summary>${inline(b.pergunta)}</summary><div class="r">${b.blocos ? blocos(b.blocos) : comFonte(b)}</div></details>`,
  caixa: (b) => `<div class="${b.variante}">${blocos(b.blocos)}</div>`,
  grade: (b) => `<div class="grid2">${blocos(b.blocos)}</div>`,
};
function blocos(lista) { return lista.map((b) => { if (!BLOCOS[b.tipo]) throw new Error('Tipo de bloco desconhecido: ' + b.tipo); return BLOCOS[b.tipo](b); }).join('\n'); }

function secao(s) {
  let h = `<section class="topico" id="${s.id}" aria-labelledby="${s.hid}">\n<h2 id="${s.hid}"><span class="q">${inline(s.quero)}</span> ${inline(s.titulo)}</h2>\n`;
  if (s.resumo) h += `<p class="resumo">${inline(s.resumo)}</p>\n`;
  if (s.calculadora) h += calculadoraHtml + '\n';
  return h + blocos(s.blocos) + '\n</section>';
}

export function renderGuia(d) {
  const cartoes = d.cartoes.map((c) => `<li data-k="${escAttr(c.chaves)}"><a href="${escAttr(c.href)}"${c.externo ? ' target="_blank" rel="noopener"' : ''}><span class="q">${inline(c.quero)}</span><span class="t">${inline(c.titulo)}</span><span class="d">${inline(c.descricao)}</span></a></li>`).join('\n');
  const p = d.perguntas;
  return `<a class="skip" href="#conteudo">Ir para o conteúdo</a>

<header class="topo">
  <div class="wrap">
    <p class="eyebrow">PPGCIAM · Ufac</p>
    <h1>${inline(d.h1)}</h1>
    <p>${inline(d.apresentacao)}</p>
    <span class="nivel">${inline(d.emblema)}</span>
    <button type="button" class="imprimir" data-imprimir>Imprimir ou salvar em PDF</button>
  </div>
</header>

<main id="conteudo" class="wrap">
<div class="aviso" role="note">
<strong>Material informativo.</strong>
${inline(d.avisoTexto.replace(/^\*\*Material informativo\.\*\* /, ''))}
<br><small>Última atualização: <span id="dataAtualizacao">${esc(d.atualizacao)}</span> · ${esc(d.versao)}</small>
</div>

<div class="busca">
<label for="q">Procure um assunto</label>
<input id="q" type="search" placeholder="Ex.: qualificação, prorrogação, créditos, diploma" autocomplete="off">
</div>

<h2 class="quero" id="indice">O que você quer fazer?</h2>
<ul class="cards" id="cards">
${cartoes}
</ul>
<p id="semresultado" role="status">Nenhum assunto encontrado. Tente outra palavra.</p>

${d.secoes.map(secao).join('\n\n')}

<h2 class="quero"${p.margemTopo ? ` style="margin-top:${p.margemTopo}"` : ''}>${inline(p.titulo)}</h2>
${blocos(p.itens)}
</main>

<footer class="rodape">
  <div class="wrap">
    <h2>${inline(d.rodape.titulo)}</h2>
    <ul>
${d.rodape.normas.map((n) => `<li>${inline(n)}</li>`).join('\n')}
    </ul>
${d.rodape.paragrafos.map((x) => `<p>${inline(x)}</p>`).join('\n')}
    <a class="topo-link" href="#indice" style="color:#fff">${esc(d.rodape.topo)}</a>
  </div>
</footer>
<script type="application/json" id="guia-config">${JSON.stringify(d.calculadora.regras).replace(/</g, '\\u003c')}</script>`;
}
