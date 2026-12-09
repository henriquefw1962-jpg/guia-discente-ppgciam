// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Bloco "Dúvidas rápidas" no fim do guia.
import { porNivel } from '../por-nivel.js';

export default {
  margemTopo: "48px",
  titulo: "Dúvidas rápidas",
  quero: null,
  itens: [
    {
      tipo: "faq",
      pergunta: "Posso defender antes dos {{duracaoMinimaMeses}} meses?",
      texto: "Não. A duração mínima do curso é de {{duracaoMinimaMeses}} meses, contados da primeira matrícula.",
      fonte: "Art. 41",
    },
    {
      tipo: "faq",
      pergunta: "Quantos membros de fora da Ufac a banca precisa ter?",
      texto: "Pré-qualificação: pelo menos 1 titular externo à Ufac e ao Programa. Qualificação e defesa: pelo menos 2. Não há mínimo de membros internos. Docente de outra instituição que integra o corpo docente do Programa não conta como externo, e o orientador e o coorientador também não entram na conta. O Colegiado aprova a composição.",
      fonte: "Normativa 01/2026, Arts. 4º e 5º",
    },
    {
      tipo: "faq",
      pergunta: "O que é a memória de banca?",
      texto: "É a exigência de que pelo menos 1 titular da banca de defesa, que não seja o orientador nem o coorientador, tenha participado da sua banca de qualificação. A regra vale para todos, inclusive para quem já se qualificou e ainda não defendeu. Só o Colegiado pode dispensá-la, em caso de força maior comprovada, com requerimento fundamentado apresentado junto com o pedido de defesa. Indisponibilidade de agenda e distância não são força maior.",
      fonte: "Normativa 01/2026, Art. 6º",
    },
    {
      tipo: "faq",
      pergunta: "A pré-qualificação reprovada dá nova chance?",
      texto: porNivel({ mestrado: "Não. O Regimento diz que o aluno reprovado na pré-qualificação é desligado. Na qualificação, há uma nova oportunidade.", doutorado: "Não. O Regimento diz que o aluno reprovado na pré-qualificação é desligado. Na qualificação, há uma nova oportunidade, em até 60 dias." }),
      fonte: "Arts. {{artPrequalificacao}}, VIII, e {{artQualificacaoReprovacao}}",
    },
    {
      tipo: "faq",
      pergunta: "Quanto tempo antes devo mandar o texto à banca?",
      texto: "Pré-qualificação: 10 dias. Qualificação: 15 dias. Para a defesa, o requerimento deve ser feito pelo SEI com 45 dias de antecedência, e a versão final do trabalho deve chegar aos membros da banca 30 dias antes.",
      fonte: "Arts. {{artPrequalificacao}} e {{artQualificacao}}; Res. CONSU 308, Art. 93",
    },
    {
      tipo: "faq",
      pergunta: "A banca pode ser feita por videoconferência?",
      texto: "Sim, nas três etapas (pré-qualificação, qualificação e defesa), desde que a sessão remota seja síncrona (ao vivo).",
      fonte: "Arts. {{artPrequalificacao}}, {{artQualificacaoReprovacao}} e 71",
    },
    {
      tipo: "faq",
      pergunta: "Posso ter bolsa?",
      texto: "Ser admitido no Programa não garante bolsa. Quando houver bolsas, a distribuição segue as normas das agências de fomento e da PROPEG e os critérios da Comissão de Bolsas.",
      fonte: "Art. 37",
    },
    {
      tipo: "faq",
      pergunta: "Quantos orientandos um professor pode ter?",
      texto: "Até 6 orientandos ao mesmo tempo para professor permanente e até 3 para professor colaborador, salvo manifestação favorável do Colegiado.",
      fonte: "Art. 44, §§ 3º e 4º",
    },
    {
      tipo: "faq",
      pergunta: "Posso trocar de orientador?",
      texto: "O Colegiado pode autorizar a substituição, a pedido do orientando ou do orientador. O aceite do novo orientador é feito por requerimento formal à Coordenação, com justificativas.",
      fonte: "Art. 44, § 1º",
    },
  ],
};
