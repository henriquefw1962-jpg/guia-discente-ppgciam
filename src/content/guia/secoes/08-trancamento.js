// Seção "trancamento" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "trancamento",
  hid: "h-tra",
  quero: "Quero pedir",
  titulo: "trancamento",
  resumo: "Há dois casos: trancar uma **disciplina** e trancar o **curso**. Os dois dependem da anuência do orientador e de decisão do Colegiado.",
  blocos: [
    {
      tipo: "subtitulo",
      texto: "Trancar uma disciplina",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Peça à Coordenação, **com a anuência do orientador**.",
        },
        {
          texto: "Só é possível enquanto você **não tiver concluído 25%** do desenvolvimento da disciplina, dentro do calendário acadêmico.",
          fonte: "Art. 35",
        },
        {
          texto: "O trancamento de uma disciplina é permitido **uma única vez** durante o curso.",
          fonte: "Res. CONSU 50, Art. 28, § 2º",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Trancar o curso",
    },
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "Só é possível **a partir do segundo semestre letivo** do curso.",
        },
        {
          texto: porNivel({ mestrado: "Por **6 meses**, **sem possibilidade de renovação** no mestrado.", doutorado: "Por **6 meses**, com **uma única renovação** por igual período no doutorado (até 12 meses no total)." }),
        },
        {
          texto: "Pedido pelo **SEI**, com requerimento específico (modelo na [página de documentos do Programa]({{programa.documentos}})), justificativa e anuência do orientador. O Colegiado decide.",
        },
        {
          texto: "Terminado o período, **peça formalmente o reingresso** (ou a continuidade). Se não pedir, você entra em processo de jubilamento.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "atencao",
      blocos: [
        {
          tipo: "p",
          texto: "**E o prazo do curso?** O período de trancamento **conta** no prazo máximo do curso. A única exceção é a **licença-maternidade**.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Arts. 35 e 36 (§ 2º) e Art. 7º, XIII; Resolução CONSU nº 50, Art. 28.",
    },
  ],
};
