// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "seminario" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "seminario",
  hid: "h-sem",
  quero: "Quero saber sobre",
  titulo: "o Seminário Anual",
  resumo: "Todo ano o Programa realiza o Seminário de Acompanhamento Discente. A participação é **obrigatória** para os discentes regularmente matriculados: você apresenta o andamento da sua pesquisa e das demais atividades do período.",
  blocos: [
    {
      tipo: "subtitulo",
      texto: "Como funciona",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "A apresentação no Seminário **substitui o relatório anual de atividades**, para fins de acompanhamento interno do Programa. Relatórios exigidos pela Ufac, por agências de fomento ou por normas superiores continuam sendo devidos.",
        },
        {
          texto: "Uma **comissão designada pelo Colegiado** avalia o cumprimento do cronograma, o desenvolvimento da pesquisa, a produção acadêmico-científica e a participação nas atividades previstas.",
        },
        {
          texto: "Os **critérios, prazos, composição da comissão e procedimentos** são aprovados pelo Colegiado e divulgados aos discentes antes do Seminário. Acompanhe os avisos do Programa.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Bolsistas e não bolsistas",
    },
    {
      tipo: "lista",
      estilo: "simples",
      itens: [
        {
          texto: "**Bolsistas:** a participação e o desempenho satisfatório são critérios para manter ou renovar a bolsa. Ausência injustificada ou desempenho insatisfatório pode levar à não renovação ou ao cancelamento da bolsa, sempre com direito a justificativa, contraditório e ampla defesa, em decisão fundamentada do Colegiado registrada em ata.",
        },
        {
          texto: "**Não bolsistas:** a ausência injustificada ou o desempenho insatisfatório é acompanhado pela Coordenação e pelo orientador e não é, por si só, motivo de desligamento.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Normativa Interna PPGCIAM nº 01/2026, Art. 10.",
    },
  ],
};
