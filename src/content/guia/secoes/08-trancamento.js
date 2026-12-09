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
          texto: "Só é possível enquanto **não tiver passado 30%** da carga horária da disciplina, dentro do calendário acadêmico.",
          fonte: "Res. CONSU 308, Art. 60, § 3º",
        },
        {
          texto: "Você pode cancelar a matrícula em **até duas disciplinas**.",
          fonte: "Res. CONSU 308, Art. 60, § 3º",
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
          texto: "O trancamento **não pode passar de 180 dias**.",
          fonte: "Res. CONSU 308, Art. 67, § 2º",
        },
        {
          texto: "**Não é concedido durante a prorrogação** do prazo para concluir o curso.",
          fonte: "Res. CONSU 308, Art. 67, § 4º",
        },
        {
          texto: "Pedido pelo **SEI**, com requerimento específico (modelo na [página de documentos do Programa]({{programa.documentos}})), justificativa e anuência do orientador. O Colegiado decide.",
        },
        {
          texto: "Terminado o período, **faça a matrícula** no prazo do calendário acadêmico. Se não fizer, a situação é tratada como abandono e pode levar ao desligamento.",
          fonte: "Res. CONSU 308, Art. 67, § 5º",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "atencao",
      blocos: [
        {
          tipo: "p",
          texto: "**E o prazo do curso?** O trancamento **não suspende nem interrompe** a contagem do prazo do curso. A prorrogação garantida por lei (parto, adoção etc.) é um pedido à parte: veja [prorrogação de prazo](#prorrogacao).",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Resolução CONSU nº 308/2026, Arts. 60, § 3º, e 66 a 68; Regimento Interno, Arts. 35 e 36 e Art. 7º, XIII.",
    },
  ],
};
