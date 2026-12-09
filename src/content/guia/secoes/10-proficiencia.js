// Seção "proficiencia" do guia. conferido_em = data da última atualização informada no guia original (17/11/2026).
// Cada item pode ter "fonte" (norma e artigo). Textos diferentes por nível: porNivel({ mestrado: "...", doutorado: "..." }).
import { porNivel } from '../../por-nivel.js';

export default {
  conferido_em: "17/11/2026",
  id: "proficiencia",
  hid: "h-prof",
  quero: "Quero saber sobre",
  titulo: "a proficiência em língua estrangeira",
  resumo: porNivel({ mestrado: "Para receber o título de Mestre, você precisa ser considerado **aprovado** em exame de proficiência em uma língua estrangeira, **preferencialmente inglês**.", doutorado: "Para receber o título de Doutor, você precisa ser considerado **aprovado** em exame de proficiência em uma língua estrangeira **diferente da utilizada no mestrado**." }),
  blocos: [
    {
      tipo: "lista",
      estilo: "check",
      itens: [
        {
          texto: "**Não há nota mínima** definida: o que se exige é o resultado **APROVADO** no exame que você realizar.",
        },
        {
          texto: "**Guarde o comprovante** da aprovação e entregue-o à Secretaria. O registro da prova de proficiência precisa constar do histórico escolar na hora de pedir o diploma.",
        },
        {
          texto: porNivel({ mestrado: "Para saber como e quando realizar o exame, fale com a Secretaria: [{{programa.email}}](mailto:{{programa.email}}).", doutorado: "Para saber como e quando realizar o exame, ou qual língua vale no seu caso, fale com a Secretaria: [{{programa.email}}](mailto:{{programa.email}})." }),
        },
      ],
    },
    {
      tipo: "base",
      texto: "Base legal: Regimento Interno, Art. 75, III; Resolução CONSU nº 308/2026, Arts. 92, II, e 101, II; Instrução Normativa NURCA nº 03/2025, Art. 3º.",
    },
  ],
};
