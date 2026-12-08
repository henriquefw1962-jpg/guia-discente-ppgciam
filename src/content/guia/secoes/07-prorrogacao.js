// Seção "prorrogacao" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "prorrogacao",
  hid: "h-pro",
  quero: "Quero pedir",
  titulo: "prorrogação de prazo",
  resumo: "Se não conseguir qualificar ou defender dentro do prazo, é possível pedir prorrogação ao Colegiado. O pedido deve ser feito com antecedência e com justificativa e cronograma.",
  blocos: [
    {
      tipo: "subtitulo",
      texto: "Quando pedir",
    },
    {
      tipo: "p",
      texto: "Até **60 dias antes do prazo máximo da defesa**: faça o pedido com, no mínimo, 60 dias de antecedência. Use a [calculadora](#calculadora) para saber a sua data.",
    },
    {
      tipo: "subtitulo",
      texto: "O que o pedido precisa conter",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "**Razões amplamente justificadas.**",
        },
        {
          texto: "**Cronograma detalhado** que mostre ser viável concluir o curso e defender a {{trabalho}} dentro do prazo pedido.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Como funciona",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Converse com o orientador** e defina o novo prazo e o cronograma.",
        },
        {
          texto: "**Faça o pedido à Coordenação, pelo SEI**, com a justificativa e o cronograma.",
        },
        {
          texto: "**O Colegiado analisa** o pedido em reunião e decide. Acompanhe pelo processo.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "destaque",
      blocos: [
        {
          tipo: "p",
          texto: "**Atenção:** ultrapassar o prazo máximo do curso sem prorrogação é motivo de desligamento.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Art. 42, §§ 1º e 2º, e Art. 43, VI.",
    },
  ],
};
