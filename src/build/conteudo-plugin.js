// Plugin do Vite: monta o HTML dos guias a partir dos arquivos de conteúdo (src/content/).
// Funciona no "npm run dev" (recarrega ao salvar um arquivo de conteúdo) e no "npm run build".
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderGuia } from '../components/guia.js';
import { esc, escAttr } from '../components/inline.js';

const RAIZ = path.resolve('src/content');

async function carregaGuia(nivel) {
  const arq = path.join(RAIZ, '_extraido', `${nivel}.json`);
  return JSON.parse(fs.readFileSync(arq, 'utf8'));
}

export default function conteudo() {
  return {
    name: 'ppgciam-conteudo',
    async transformIndexHtml(html) {
      const m = html.match(/<!--GUIA:(\w+)-->/);
      if (!m) return html;
      const d = await carregaGuia(m[1]);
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
