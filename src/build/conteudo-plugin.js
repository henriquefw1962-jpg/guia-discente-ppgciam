// Plugin do Vite: monta o HTML dos guias a partir dos arquivos de conteúdo (src/content/).
// Funciona no "npm run dev" (recarrega ao salvar um arquivo de conteúdo) e no "npm run build".
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderGuia } from '../components/guia.js';
import { esc, escAttr } from '../components/inline.js';

const RAIZ = path.resolve('src/content');

async function carregaGuia(nivel, servidor) {
  // No "npm run dev" o Vite recarrega os arquivos de conteúdo quando você salva; no build lê direto.
  const arq = path.join(RAIZ, 'montar.js');
  const mod = servidor ? await servidor.ssrLoadModule(arq) : await import(pathToFileURL(arq).href);
  return mod.montaGuia(nivel);
}

// Troca {{programa.email}}, {{programa.portal}} etc. pelos valores de src/content/programa.js em qualquer página.
async function trocaPrograma(html, servidor) {
  if (!html.includes('{{programa.')) return html;
  const arq = path.join(RAIZ, 'programa.js');
  const programa = (servidor ? await servidor.ssrLoadModule(arq) : await import(pathToFileURL(arq).href)).default;
  return html.replace(/\{\{programa\.(\w+)\}\}/g, (_, k) => { if (programa[k] === undefined) throw new Error('Dado do Programa desconhecido: ' + k); return programa[k]; });
}

// Ícone da aba e metadados de compartilhamento (título, descrição, imagem), montados a partir do <title> e da descrição de cada página.
async function metadados(html, servidor) {
  const arq = path.join(RAIZ, 'programa.js');
  const programa = (servidor ? await servidor.ssrLoadModule(arq) : await import(pathToFileURL(arq).href)).default;
  const titulo = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1];
  if (!titulo) return html;
  const site = programa.urlSite ? programa.urlSite.replace(/\/?$/, '/') : '';
  const tags = ['<link rel="icon" type="image/jpeg" href="img/logo-ppgciam.jpg">',
    '<meta property="og:type" content="website">', '<meta property="og:locale" content="pt_BR">',
    `<meta property="og:site_name" content="${escAttr(programa.sigla)}">`, `<meta property="og:title" content="${titulo}">`];
  if (desc) tags.push(`<meta property="og:description" content="${desc}">`);
  if (site) tags.push(`<meta property="og:image" content="${site}img/logo-ppgciam.jpg">`);
  tags.push('<meta name="twitter:card" content="summary">');
  return html.replace('</head>', tags.join('\n') + '\n</head>');
}

// Índice da busca da página inicial: cartões dos dois guias + serviços (lidos de servicos.html).
async function dadosBusca(servidor) {
  const itens = [];
  for (const [nivel, nome] of [['mestrado', 'Guia do Mestrado'], ['doutorado', 'Guia do Doutorado']]) {
    const d = await carregaGuia(nivel, servidor);
    for (const c of d.cartoes) if (!c.externo) itens.push({ guia: nome, titulo: c.titulo.replace(/\*|\{\w+:|\}/g, ''), descricao: c.descricao, chaves: c.chaves, href: `guia-${nivel}.html${c.href}` });
  }
  const sv = (await import('node:fs')).readFileSync(path.resolve('src/pages/servicos.html'), 'utf8');
  for (const m of sv.matchAll(/<h3>([^<]*)<\/h3>\s*<p class="d">([^<]*)<\/p>[^]*?<a class="go" href="([^"]*)"/g)) itens.push({ guia: 'Serviços', titulo: m[1], descricao: m[2], chaves: '', href: m[3] });
  return itens;
}

export default function conteudo() {
  return {
    name: 'ppgciam-conteudo',
    async transformIndexHtml(html, ctx) {
      html = await trocaPrograma(html, ctx.server);
      const m = html.match(/<!--GUIA:(\w+)-->/);
      if (html.includes('<!--BUSCA-->')) html = html.replace('<!--BUSCA-->', `<script type="application/json" id="busca-dados">${JSON.stringify(await dadosBusca(ctx.server)).replace(/</g, '\\u003c')}</script>`);
      if (!m) return metadados(html, ctx.server);
      const d = await carregaGuia(m[1], ctx.server);
      return metadados(html
        .replace('{{guia.titulo}}', esc(d.titulo))
        .replace('{{guia.descricao}}', escAttr(d.descricao))
        .replace(m[0], renderGuia(d)), ctx.server);
    },
    handleHotUpdate({ file, server }) {
      if (path.resolve(file).startsWith(RAIZ)) { server.ws.send({ type: 'full-reload' }); return []; }
    },
  };
}
