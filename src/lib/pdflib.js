// Carrega a biblioteca de PDF (pdf-lib) só quando precisa: ao anexar um PDF ou ao clicar em "Gerar".
// Assim a página abre rápido, principalmente no celular.
let promessa;
export const carregaPdfLib = () => (promessa ||= import('pdf-lib'));
