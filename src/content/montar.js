// Monta os dados de um guia (mestrado ou doutorado) a partir dos arquivos de conteúdo.
import programa from './programa.js';
import mestrado from './niveis/mestrado.js';
import doutorado from './niveis/doutorado.js';
import pagina from './guia/pagina.js';
import indice from './guia/indice.js';
import secoes from './guia/secoes.js';
import duvidas from './guia/duvidas.js';
import rodape from './guia/rodape.js';
import calculadora from './guia/calculadora.js';

const NIVEIS = { mestrado, doutorado };

import { ehPorNivel } from './por-nivel.js';

function aplica(x, nivel, params) {
  if (ehPorNivel(x)) return aplica(x[nivel], nivel, params);
  if (typeof x === 'string') return x.replace(/\{\{([\w.]+)\}\}/g, (_, nome) => {
    const [a, b] = nome.split('.');
    const v = b === undefined ? params[a] : (a === 'programa' ? programa[b] : undefined);
    if (v === undefined) throw new Error(`Parâmetro desconhecido {{${nome}}} no nível ${nivel}`);
    return v;
  });
  if (Array.isArray(x)) return x.map((y) => aplica(y, nivel, params)).filter((y) => y !== null && y !== undefined);
  if (x && typeof x === 'object') { const o = {}; for (const k of Object.keys(x)) o[k] = aplica(x[k], nivel, params); return o; }
  return x;
}

export function montaGuia(nivel) {
  if (!NIVEIS[nivel]) throw new Error('Nível desconhecido: ' + nivel);
  const params = NIVEIS[nivel];
  const d = aplica({ ...pagina, cartoes: indice, secoes, perguntas: duvidas, rodape, calculadora }, nivel, params);
  return { ...d, parametros: params };
}
