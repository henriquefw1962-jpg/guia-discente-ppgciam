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

export default function conteudo() {
  return {
    name: 'ppgciam-conteudo',
    async transformIndexHtml(html, ctx) {
      html = await trocaPrograma(html, ctx.server);
      const m = html.match(/<!--GUIA:(\w+)-->/);
      if (!m) return html;
      const d = await carregaGuia(m[1], ctx.server);
      return html
        .replace('{{guia.titulo}}', esc(d.titulo))
        .replace('{{guia.descricao}}', escAttr(d.descricao))
        .replace(m[0], renderGuia(d));
    },
    handleHotUpdate({ file, server }) {
      if (path.resolve(file).startsWith(RAIZ)) { server.ws.send({ type: 'full-reload' }); return []; }
    },
  };
}
