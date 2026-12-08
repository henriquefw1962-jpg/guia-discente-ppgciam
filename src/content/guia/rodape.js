// Rodapé: lista de documentos consultados e contato.
import { porNivel } from '../por-nivel.js';

export default {
  titulo: "Documentos consultados",
  normas: [
    "Regimento Interno do Programa de Pós-Graduação em Sanidade e Produção Animal Sustentável na Amazônia Ocidental (PPGESPA), publicado em 20/12/2021, que permanece vigente para o PPGCIAM.",
    "Normativa Interna PPGCIAM nº 01/2026: normas complementares ao Regimento Interno.",
    "Regimento Geral dos Cursos de Pós-Graduação da Ufac (Resolução CONSU nº 50).",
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
