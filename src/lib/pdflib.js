// Carrega a biblioteca de PDF (pdf-lib) só quando precisa: ao anexar um PDF ou ao clicar em "Gerar".
// Assim a página abre rápido, principalmente no celular.
let promessa;
export const carregaPdfLib = () => (promessa ||= import('pdf-lib'));

// Lê um logo da pasta public/img (só quando o PDF vai ser gerado).
export async function carregaLogo(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('Não foi possível carregar a imagem ' + url);
  return new Uint8Array(await r.arrayBuffer());
}
