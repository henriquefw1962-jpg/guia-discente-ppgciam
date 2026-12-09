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
      texto: "Até **30 dias antes do fim do prazo máximo da defesa**: faça o pedido com, no mínimo, 30 dias de antecedência. Use a [calculadora](#calculadora) para saber a sua data.",
    },
    {
      tipo: "p",
      texto: "O Colegiado pode conceder prorrogação de **até 6 meses**, no Mestrado e no Doutorado, a partir de situações específicas justificadas por você e pelo orientador.",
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
      tipo: "subtitulo",
      texto: "Prorrogação garantida por lei (até 180 dias)",
    },
    {
      tipo: "p",
      texto: "Em caso de **parto, paternidade, nascimento de filho, adoção ou guarda judicial para adoção**, a Coordenação deve garantir a prorrogação de **até 180 dias** dos prazos de créditos, qualificação e defesa, para bolsistas e não bolsistas. A mesma garantia vale para quem tem **filho internado por mais de 30 dias** (no mínimo, pelo período da internação, com comprovação).",
      fonte: "Res. CONSU 308, Art. 63",
    },
    {
      tipo: "p",
      texto: "Para usar esse direito, envie um **comunicado formal à Coordenação** com as datas de início e de término e os documentos que comprovam a situação. A bolsa segue as regras da agência financiadora.",
    },
    {
      tipo: "base",
      texto: "Base legal: Resolução CONSU nº 308/2026, Arts. 62 e 63; Regimento Interno, Art. 42 e Art. 43, VI.",
    },
  ],
};
