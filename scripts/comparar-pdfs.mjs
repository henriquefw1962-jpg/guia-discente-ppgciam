// Uso: node scripts/comparar-pdfs.mjs <pasta-A> <pasta-B>
// Compara PDFs de mesmo nome: nº de páginas, tamanho das páginas e o conteúdo desenhado (textos, posições, imagens),
// ignorando data de criação e metadados.
import { PDFDocument, PDFName, PDFRawStream, PDFArray, PDFDict } from 'pdf-lib';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

const [A, B] = process.argv.slice(2);
const sha = (b) => crypto.createHash('sha1').update(b).digest('hex').slice(0, 12);

async function resumo(arq) {
  const doc = await PDFDocument.load(fs.readFileSync(arq), { updateMetadata: false });
  return doc.getPages().map((p) => {
    const { width, height } = p.getSize();
    const c = p.node.Contents(); const refs = c instanceof PDFArray ? c.asArray() : [c];
    const partes = refs.map((r) => {
      const s = doc.context.lookup(r);
      const bruto = Buffer.from(s.getContents());
      return s instanceof PDFRawStream && /Flate/.test(String(s.dict.get(PDFName.of('Filter')))) ? zlib.inflateSync(bruto) : bruto;
    });
    const xo = p.node.Resources()?.lookupMaybe(PDFName.of('XObject'), PDFDict);
    const imgs = xo ? xo.keys().map((k) => { const s = doc.context.lookup(xo.get(k)); return `${k}:${sha(Buffer.from(s.getContents()))}`; }).sort() : [];
    return { tam: `${width}x${height}`, conteudo: sha(Buffer.concat(partes)), imgs: imgs.join(',') };
  });
}

let falhas = 0;
for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.pdf')).sort()) {
  const [ra, rb] = [await resumo(path.join(A, f)), await resumo(path.join(B, f))];
  const igual = JSON.stringify(ra) === JSON.stringify(rb);
  if (!igual) falhas++;
  console.log(`${igual ? 'IGUAL ' : 'DIFERE'} ${f} (${ra.length} pág. / ${rb.length} pág.)`);
}
process.exit(falhas ? 1 : 0);
