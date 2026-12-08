// Cálculo de datas dos guias. Funções puras (sem tela), para poderem ser testadas.
// Datas são sempre "dia local à meia-noite", como na calculadora original.

export function lerData(texto) {
  if (!texto) return null;
  const p = texto.split('-');
  return new Date(+p[0], +p[1] - 1, +p[2]);
}

// Soma meses mantendo o dia do mês; se o dia não existir no mês final, usa o último dia (ex.: 31/08 + 6 meses = 28/02).
export function somaMeses(d, m) {
  const t = new Date(d.getFullYear(), d.getMonth() + m, 1);
  const ultimo = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), ultimo));
}
export const somaDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export function formataData(d) {
  const dd = ('0' + d.getDate()).slice(-2), mm = ('0' + (d.getMonth() + 1)).slice(-2);
  return dd + '/' + mm + '/' + d.getFullYear() + ' (' + SEMANA[d.getDay()] + ')';
}
export const meiaNoite = (h) => new Date(h.getFullYear(), h.getMonth(), h.getDate());
export const diasEntre = (a, b) => Math.round((a - b) / 86400000);

/**
 * Calcula as datas do guia.
 * regras: objeto de src/content/guia/calculadora.js (já com os números do nível).
 * entrada: { matricula, licencaMeses, prorrogacaoMeses, dataQualificacao?, dataDefesa? }
 */
export function calculaPrazos(regras, entrada) {
  const n = (x) => Number(x);
  const { matricula: mat, licencaMeses: lic, prorrogacaoMeses: pro, dataQualificacao: dq, dataDefesa: dd } = entrada;
  const qual = somaMeses(mat, n(regras.qualificacao.meses) + lic);
  const def = somaMeses(mat, n(regras.defesaMaxima.meses) + lic + pro);
  const min = somaMeses(mat, n(regras.defesaMinima.meses));
  const linhas = [
    { etapa: 'Pré-qualificação', data: somaMeses(mat, n(regras.prequalificacao.meses)), como: regras.prequalificacao.meses + ' meses da matrícula (' + regras.prequalificacao.fonte + ')' },
    { etapa: 'Qualificação', data: qual, como: regras.qualificacao.meses + ' meses da matrícula' + (lic ? ' + ' + lic + ' de licença' : '') + ' (' + regras.qualificacao.fonte + ')' },
    { etapa: 'Pedir prorrogação ao Colegiado', data: somaDias(def, -n(regras.pedirProrrogacao.diasAntesDoPrazoMaximo)), como: regras.pedirProrrogacao.diasAntesDoPrazoMaximo + ' dias antes do prazo máximo da defesa (' + regras.pedirProrrogacao.fonte + ')' },
    { etapa: 'Defesa: prazo máximo', data: def, como: regras.defesaMaxima.meses + ' meses' + (lic || pro ? ' + ' + (lic + pro) + ' de licença/prorrogação' : '') + ' (' + regras.defesaMaxima.fonte + ')' },
  ];
  if (dq) linhas.push({ etapa: 'Solicitar a banca da qualificação', data: somaDias(dq, -n(regras.bancaQualificacao.diasAntes)), como: regras.bancaQualificacao.diasAntes + ' dias antes de ' + formataData(dq) + ' (' + regras.bancaQualificacao.fonte + ')' });
  if (dd) {
    linhas.push({ etapa: 'Requerer a defesa pelo SEI', data: somaDias(dd, -n(regras.requererDefesa.diasAntes)), como: regras.requererDefesa.diasAntes + ' dias antes de ' + formataData(dd) + ' (' + regras.requererDefesa.fonte + ')' });
    linhas.push({ etapa: 'Entregar a versão final', data: somaDias(dd, n(regras.versaoFinal.diasDepois)), como: regras.versaoFinal.diasDepois + ' dias depois de ' + formataData(dd) + ' (' + regras.versaoFinal.fonte + ')' });
  }
  const aPartirDe = [{ etapa: 'Defesa: a partir de', data: min, como: 'duração mínima de ' + regras.defesaMinima.meses + ' meses (' + regras.defesaMinima.fonte + ')' }];
  const avisos = [];
  if (dd && dd > def) avisos.push({ tipo: 'defesaDepoisDoPrazo' });
  if (dd && dd < min) avisos.push({ tipo: 'defesaAntesDoMinimo', meses: regras.defesaMinima.meses, fonte: regras.defesaMinima.fonte });
  if (dq && dq > qual) avisos.push({ tipo: 'qualificacaoDepoisDoPrazo' });
  return { linhas, aPartirDe, avisos };
}
