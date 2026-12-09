// Rodapé: lista de documentos consultados e contato.
import { porNivel } from '../por-nivel.js';

export default {
  titulo: "Documentos consultados",
  normas: [
    "Regimento Interno do Programa de Pós-Graduação em Ciência Animal na Amazônia (PPGCIAM), publicado em 20/12/2021, que permanece vigente.",
    "Normativa Interna PPGCIAM nº 01/2026: normas complementares ao Regimento Interno.",
    "Regimento Geral da Pós-Graduação Stricto Sensu da Ufac (Resolução CONSU nº 308, de 25/11/2026), que revogou a Resolução CONSU nº 50/2009.",
    porNivel({ mestrado: "Instrução Normativa nº 02/2018 do Colegiado: atividades complementares do Mestrado (05/06/2018).", doutorado: "Instrução Normativa nº 01/2018 do Colegiado: atividades complementares do Doutorado (17/07/2018)." }),
    "Instrução Normativa NURCA nº 03/2025: expedição de diplomas de pós-graduação (06/10/2025).",
    "Formulários do Programa, disponíveis na [página de documentos do Programa]({{programa.documentos}}).",
  ],
  paragrafos: [
    "Formulários e modelos: [página de documentos do Programa]({{programa.documentos}}).",
    "Encontrou um erro ou uma regra desatualizada? Escreva para [{{programa.email}}](mailto:{{programa.email}}).",
  ],
  topo: "↑ Voltar ao início",
};
