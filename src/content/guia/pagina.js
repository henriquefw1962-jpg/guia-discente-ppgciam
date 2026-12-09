// Título, cabeçalho e aviso de "material informativo" dos guias.
import { porNivel } from '../por-nivel.js';

export default {
  titulo: "Guia do Discente – {{Nivel}} | PPGCIAM",
  descricao: porNivel({ mestrado: "Guia didático com as regras do Mestrado do PPGCIAM: pré-qualificação, qualificação, atividades complementares, defesa, prazos, trancamento e diploma.", doutorado: "Guia didático com as regras do Doutorado do PPGCIAM: pré-qualificação, qualificação, atividades complementares, defesa da tese, prazos, trancamento e diploma." }),
  h1: "Guia do Discente: {{Nivel}}",
  apresentacao: "As regras do Programa de Pós-Graduação em Ciência Animal na Amazônia, explicadas passo a passo: o que fazer, quando fazer e como pedir.",
  emblema: "{{Nivel}}",
  avisoTexto: "**Material informativo.** Este guia resume as normas do Programa para facilitar a consulta e não substitui os documentos oficiais. Em caso de conflito, prevalecem a Resolução CONSU nº 308/2026 (Regimento Geral da Pós-Graduação da Ufac) e, no que ela não trata, o Regimento Interno do Programa. Na dúvida, fale com a Secretaria antes de agir: [{{programa.email}}](mailto:{{programa.email}}). Os modelos dos demais formulários estão na [página de documentos do Programa]({{programa.documentos}}). Para pré-qualificação, qualificação e defesa, use o [gerador de solicitação de banca](solicitacao-de-banca.html).",
  atualizacao: "17/11/2026",
  versao: porNivel({ mestrado: "versão 1.2 (Mestrado).", doutorado: "versão 1.1 (Doutorado)." }),
};
