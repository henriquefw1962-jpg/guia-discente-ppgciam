// [CONFERIR: citações dos artigos da Normativa 01/2026 (versão vigente, com memória de banca) não puderam ser conferidas: o .docx de referencias/ é versão anterior. Conferir quando o texto vigente estiver na pasta. Ver docs/divergencias-fase2.md]
// Seção "defesa" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "defesa",
  hid: "h-def",
  quero: "Quero marcar",
  titulo: "a defesa da {{trabalho}}",
  resumo: "O pedido é feito pelo SEI com pelo menos **45 dias** de antecedência. Antes disso, é preciso ter qualificação aprovada, créditos concluídos (incluindo os de ACC) e estar dentro do prazo máximo de {{duracaoMaximaMeses}} meses.",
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
              texto: "Requisitos",
            },
            {
              tipo: "lista",
              estilo: "check",
              itens: [
                {
                  texto: "Qualificação **aprovada**.",
                },
                {
                  texto: "**{{creditosAcc}} créditos de ACC concluídos**: sem eles, a defesa não pode ser marcada. [Veja como pedir](#acc).",
                },
                {
                  texto: "Estar dentro da **duração máxima de {{duracaoMaximaMeses}} meses** (ou do prazo prorrogado). A duração mínima é de {{duracaoMinimaMeses}} meses.",
                },
                {
                  texto: "{{Trabalho}} no formato de capítulos, nos modelos do Programa, seguindo a ABNT e as normas de editoração do Programa e da PROPEG.",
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
                  texto: "Requerer a defesa pelo SEI: pelo menos **45 dias antes** da data prevista.",
                  fonte: "Res. CONSU 308, Art. 93, § 2º",
                },
                {
                  texto: "Enviar a versão final do trabalho aos membros da banca: pelo menos **30 dias antes** da defesa.",
                  fonte: "Res. CONSU 308, Art. 93, § 3º",
                },
                {
                  texto: "Inserir a {{trabalho}} no SEI no prazo determinado. **Não inserir impede a defesa** e exige adiamento.",
                },
                {
                  texto: "Versão final, depois da defesa: até **60 dias corridos**.",
                  fonte: "Res. CONSU 308, Art. 100",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "A banca",
    },
    {
      tipo: "lista",
      estilo: "simples",
      itens: [
        {
          texto: porNivel({ mestrado: "**3 membros titulares e 1 suplente**, todos doutores.", doutorado: "**5 membros titulares e 2 suplentes**, todos doutores." }),
        },
        {
          texto: "O orientador preside. O coorientador não conta como titular, a não ser que o orientador falte.",
        },
        {
          texto: porNivel({ mestrado: "Pelo menos **2 titulares externos à Ufac e ao Programa**, isto é, que não integram o corpo docente do Programa nem têm vínculo funcional com a Ufac. Orientador e coorientador não entram nessa conta, e não há mínimo de membros internos.", doutorado: "Pelo menos **2 titulares externos à Ufac e ao Programa**, isto é, que não integram o corpo docente do Programa nem têm vínculo funcional com a Ufac. Orientador e coorientador não entram nessa conta, e não há mínimo de membros internos. Isso também atende à exigência do Regimento de pelo menos 2 membros de fora da Ufac." }),
          fonte: "Normativa 01/2026, Art. 5º",
        },
        {
          texto: "**Memória de banca:** pelo menos 1 titular, diverso do orientador e do coorientador, precisa ter participado da sua banca de qualificação (como titular, ou como suplente que tenha substituído um titular; a ata da qualificação comprova). Vale também para quem já se qualificou e ainda não defendeu. Só o Colegiado pode dispensar, em caso de força maior comprovada (doença grave, falecimento ou outro impedimento legal), mediante requerimento fundamentado apresentado junto com o pedido de defesa. Agenda e distância não bastam, porque a defesa pode ser remarcada ou feita por videoconferência.",
          fonte: "Normativa 01/2026, Art. 6º",
        },
        {
          texto: porNivel({ mestrado: "Titulares e suplente precisam ter título de doutor e qualificação compatível com o tema.", doutorado: "Titulares e suplentes precisam ter título de doutor e qualificação compatível com o tema." }),
        },
        {
          texto: "Você define a banca com o orientador e informa os nomes no pedido de defesa. O Colegiado aprova a composição.",
        },
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Passo a passo",
    },
    {
      tipo: "gerar",
      texto: "Gerar a solicitação de defesa",
      href: "solicitacao-de-banca.html",
      nota: "O gerador monta o requerimento. O pedido continua sendo feito pelo SEI.",
    },
    {
      tipo: "passos",
      itens: [
        {
          texto: "**Confira** se os {{creditosAcc}} créditos de ACC e os demais créditos estão concluídos e se a qualificação foi aprovada.",
        },
        {
          texto: "**Defina a banca** com o orientador, respeitando a regra de composição acima, inclusive a memória de banca.",
        },
        {
          texto: "**Gere a solicitação de defesa** no gerador (botão acima), com os dados da banca definida. Salve em PDF; assinam você e o orientador.",
        },
        {
          texto: "**Requeira a defesa pelo SEI** (você ou o orientador): anexe o requerimento assinado e a **{{trabalho}}**, com pelo menos 45 dias de antecedência da data prevista. A {{trabalho}} deve ser inserida no SEI no prazo determinado.",
        },
        {
          texto: "**Apresente** em sessão pública, presencial ou remota (se remota, ao vivo): de 30 a 50 minutos de fala. Cada examinador tem 30 minutos para arguir e você tem o mesmo tempo para responder.",
        },
        {
          texto: "**Resultado:** a banca decide por **maioria** dos membros com voto (orientador e titulares): **aprovado(a)**, **aprovado(a) com ressalvas** (com correções a cumprir) ou **reprovado(a)**.",
        },
        {
          texto: "**Faça as correções** indicadas pela banca, acompanhado do orientador, e envie a versão final em PDF pelo SEI à Secretaria, **junto com o comprovante de submissão do artigo**, em até 60 dias corridos da defesa. Para o pedido do diploma, essa versão deve ter todas as assinaturas cabíveis e a ficha catalográfica da Biblioteca ([veja o passo a passo do diploma](#diploma)).",
        },
      ],
    },
    {
      tipo: "caixa",
      variante: "atencao",
      blocos: [
        {
          tipo: "p",
          texto: "**Sobre o artigo:** a documentação que comprova a submissão (ou aceite) do artigo derivado da sua pesquisa deve ser entregue com a versão final. Os artigos devem ter sido submetidos em revista com classificação mínima B2 (Qualis/CAPES de Medicina Veterinária). Sem o comprovante, você **não recebe o grau**.",
        },
        porNivel({ mestrado: null, doutorado: {
            tipo: "p",
            texto: "Atenção: essa exigência é **diferente** da publicação de artigo exigida nas atividades complementares ([veja o grupo 1](#acc)). Cada uma tem a sua norma. Se tiver dúvida sobre se o mesmo artigo atende às duas, consulte a Secretaria antes de decidir.",
          } }),
      ],
    },
    {
      tipo: "subtitulo",
      texto: "Se for reprovado",
    },
    {
      tipo: "p",
      texto: "A reprovação na defesa da {{trabalho}} **desliga o discente do Programa**, de forma automática (Resolução CONSU 308/2026, Arts. 71, VI, e 99, § 5º). Por isso, só marque a defesa quando você e o orientador tiverem segurança de que o trabalho está pronto.",
    },
    {
      tipo: "base",
      texto: porNivel({ mestrado: "Base legal: Regimento Interno, Arts. 66 a 73 e 75; Normativa Interna PPGCIAM nº 01/2026, Arts. 5º a 7º; Instrução Normativa nº 02/2018 (ACC); Resolução CONSU nº 308/2026, Arts. 93, 99 e 100.", doutorado: "Base legal: Regimento Interno, Arts. 66 a 73 e 75; Normativa Interna PPGCIAM nº 01/2026, Arts. 5º a 7º; Instrução Normativa nº 01/2018 (ACC); Resolução CONSU nº 308/2026, Arts. 93, 99 e 100." }),
    },
  ],
};
