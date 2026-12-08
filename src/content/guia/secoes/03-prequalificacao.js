// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "prequalificacao" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "prequalificacao",
  hid: "h-pre",
  quero: "Quero fazer",
  titulo: "a pré-qualificação",
  resumo: "É a defesa do seu pré-projeto de pesquisa. Deve acontecer em até **5 meses** da sua matrícula, e a reprovação leva ao desligamento do Programa.",
  blocos: [
    {
      tipo: "grade",
      blocos: [
        {
          tipo: "caixa",
          variante: "box",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "Antes de pedir",
            },
            {
              tipo: "lista",
              estilo: "check",
              itens: [
                {
                  texto: "Pré-projeto escrito, com: introdução, justificativa, objetivos, material e métodos, resultados esperados, cronograma (de execução e financeiro) e referências, no modelo do Programa.",
                },
                {
                  texto: "**Banca** definida com seu orientador: todos doutores, com **pelo menos 1 titular externo à Ufac e ao Programa** (quem não integra o corpo docente do Programa nem tem vínculo funcional com a Ufac). Não há mínimo de membros internos. O Colegiado aprova a composição.",
                },
              ],
            },
          ],
        },
        {
          tipo: "caixa",
          variante: "box",
          blocos: [
            {
              tipo: "subtitulo",
              texto: "Prazos",
            },
            {
              tipo: "lista",
              estilo: "simples",
              itens: [
                {
                  texto: "Realizar a pré-qualificação: até **5 meses** da matrícula.",
                },
                {
                  texto: "Entregar o texto aos membros da banca, em PDF e Word: pelo menos **10 dias** antes.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Passo a passo",
    },
    {
      tipo: "gerar",
      texto: "Gerar a solicitação de pré-qualificação",
      href: "solicitacao-de-banca.html",
      nota: "O gerador monta o requerimento. O pedido continua sendo feito pelo SEI.",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Gere a solicitação de pré-qualificação** no gerador (botão acima): escolha a etapa e o curso, preencha os dados e salve em PDF. Assinam você e o orientador.",
        },
        {
          texto: "**Abra o processo no SEI** e anexe o requerimento assinado (que já traz a banca proposta) e o **pré-projeto**.",
        },
        {
          texto: "**Envie o texto à banca** (PDF e Word) com pelo menos 10 dias de antecedência.",
        },
        {
          texto: porNivel({ mestrado: "**Apresente** em sessão pública, de forma presencial ou remota (se for remota, precisa ser ao vivo): de 20 a 30 minutos de fala. Cada examinador tem 30 minutos para considerações e perguntas.", doutorado: "**Apresente** em sessão pública, de forma presencial ou remota (se for remota, precisa ser ao vivo): de 20 a 30 minutos de fala. Cada examinador, exceto o presidente da banca, tem 30 minutos para considerações e perguntas." }),
        },
        {
          texto: "**Aguarde o parecer.** A banca se reúne sem você. Cada examinador dá o conceito aprovado ou reprovado. Você só é aprovado se **todos** aprovarem.",
        },
        {
          texto: "**A ata**, assinada por toda a banca, é entregue à Secretaria.",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "destaque",
      blocos: [
        {
          tipo: "p",
          texto: "**Atenção:** quem é reprovado na pré-qualificação é desligado do Programa.",
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Art. {{artPrequalificacao}}; Normativa Interna PPGCIAM nº 01/2026, Arts. 4º e 7º.",
    },
  ],
};
