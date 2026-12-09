// Testes do cálculo de datas dos guias (src/lib/prazos.js). Só dados fictícios.
// Cada caso traz a conta feita à mão nos comentários, para a Secretaria poder conferir.
import { describe, it, expect } from 'vitest';
import { lerData, somaMeses, somaDias, formataData, calculaPrazos } from '../src/lib/prazos.js';
import { montaGuia } from '../src/content/montar.js';

const d = lerData;
const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
const porEtapa = (r, etapa) => iso([...r.linhas, ...r.aPartirDe].find((l) => l.etapa === etapa).data);
const regras = (nivel) => montaGuia(nivel).calculadora.regras;

describe('somaMeses (fim de mês)', () => {
  it('31/08/2025 + 6 meses = 28/02/2026 (fevereiro não tem dia 31)', () => {
    expect(iso(somaMeses(d('2025-08-31'), 6))).toBe('2026-02-28');
  });
  it('31/01/2024 + 1 mês = 29/02/2024 (ano bissexto)', () => {
    expect(iso(somaMeses(d('2024-01-31'), 1))).toBe('2024-02-29');
  });
  it('mantém o dia quando ele existe: 10/03/2025 + 5 = 10/08/2025', () => {
    expect(iso(somaMeses(d('2025-03-10'), 5))).toBe('2025-08-10');
  });
  it('passa de ano: 15/11/2025 + 3 = 15/02/2026', () => {
    expect(iso(somaMeses(d('2025-11-15'), 3))).toBe('2026-02-15');
  });
});

describe('somaDias e formataData', () => {
  it('10/03/2027 - 60 dias = 09/01/2027', () => {
    expect(iso(somaDias(d('2027-03-10'), -60))).toBe('2027-01-09');
  });
  it('formata com dia da semana: 01/01/2026 é quinta', () => {
    expect(formataData(d('2026-01-01'))).toBe('01/01/2026 (qui)');
  });
});

describe('calculaPrazos', () => {
  it('Caso 1, Mestrado, matrícula 10/03/2025, sem licença nem prorrogação', () => {
    // pré-qualificação: 10/03/2025 + 5 meses  = 10/08/2025
    // qualificação:     10/03/2025 + 20 meses = 10/11/2026
    // defesa máxima:    10/03/2025 + 24 meses = 10/03/2027
    // pedir prorrogação: 30 dias antes de 10/03/2027 (Res. 308, Art. 62, § 2º) = 10/03 -10 dias = 28/02; -20 = 08/02/2027
    // defesa mínima:    10/03/2025 + 12 meses = 10/03/2026
    const r = calculaPrazos(regras('mestrado'), { matricula: d('2025-03-10'), licencaMeses: 0, prorrogacaoMeses: 0 });
    expect(porEtapa(r, 'Pré-qualificação')).toBe('2025-08-10');
    expect(porEtapa(r, 'Qualificação')).toBe('2026-11-10');
    expect(porEtapa(r, 'Defesa: prazo máximo')).toBe('2027-03-10');
    expect(porEtapa(r, 'Pedir prorrogação ao Colegiado')).toBe('2027-02-08');
    expect(porEtapa(r, 'Defesa: a partir de')).toBe('2026-03-10');
    expect(r.avisos).toEqual([]);
  });

  it('Caso 2, Mestrado, matrícula 31/08/2025 (fim de mês)', () => {
    // pré-qualificação: 31/08/2025 + 5  = 31/01/2026 (janeiro tem 31)
    // qualificação:     31/08/2025 + 20 = abril/2027, que tem 30 dias = 30/04/2027
    // defesa máxima:    31/08/2025 + 24 = 31/08/2027
    // defesa mínima:    31/08/2025 + 12 = 31/08/2026
    const r = calculaPrazos(regras('mestrado'), { matricula: d('2025-08-31'), licencaMeses: 0, prorrogacaoMeses: 0 });
    expect(porEtapa(r, 'Pré-qualificação')).toBe('2026-01-31');
    expect(porEtapa(r, 'Qualificação')).toBe('2027-04-30');
    expect(porEtapa(r, 'Defesa: prazo máximo')).toBe('2027-08-31');
    expect(porEtapa(r, 'Defesa: a partir de')).toBe('2026-08-31');
  });

  it('Caso 3, Doutorado, matrícula 15/03/2024, 6 meses de licença e 6 de prorrogação', () => {
    // pré-qualificação: 15/03/2024 + 5          = 15/08/2024
    // qualificação:     15/03/2024 + 40 + 6     = 46 meses = 15/01/2028
    // defesa máxima:    15/03/2024 + 48 + 6 + 6 = 60 meses = 15/03/2029
    // pedir prorrogação: 30 dias antes de 15/03/2029 = 15/03 -15 = 28/02; -15 = 13/02/2029
    // defesa mínima:    15/03/2024 + 24 (licença não conta) = 15/03/2026
    const r = calculaPrazos(regras('doutorado'), { matricula: d('2024-03-15'), licencaMeses: 6, prorrogacaoMeses: 6 });
    expect(porEtapa(r, 'Pré-qualificação')).toBe('2024-08-15');
    expect(porEtapa(r, 'Qualificação')).toBe('2028-01-15');
    expect(porEtapa(r, 'Defesa: prazo máximo')).toBe('2029-03-15');
    expect(porEtapa(r, 'Pedir prorrogação ao Colegiado')).toBe('2029-02-13');
    expect(porEtapa(r, 'Defesa: a partir de')).toBe('2026-03-15');
  });

  it('Caso 4, datas da banca e da defesa informadas (Mestrado, matrícula 10/03/2025)', () => {
    // banca da qualificação: 15 dias antes de 20/05/2026 = 05/05/2026
    // requerer a defesa:     45 dias antes de 01/02/2027 (Res. 308, Art. 93, § 2º) = 01/02 -1 = 31/01; -31 = 31/12; -13 = 18/12/2026
    // versão final:          60 dias depois de 01/02/2027 (Res. 308, Art. 100) = +27 = 28/02; +31 = 31/03; +2 = 02/04/2027
    const r = calculaPrazos(regras('mestrado'), { matricula: d('2025-03-10'), licencaMeses: 0, prorrogacaoMeses: 0, dataQualificacao: d('2026-05-20'), dataDefesa: d('2027-02-01') });
    expect(porEtapa(r, 'Solicitar a banca da qualificação')).toBe('2026-05-05');
    expect(porEtapa(r, 'Requerer a defesa pelo SEI')).toBe('2026-12-18');
    expect(porEtapa(r, 'Entregar a versão final')).toBe('2027-04-02');
    expect(r.avisos).toEqual([]);
  });

  it('avisa quando as datas informadas estão fora dos limites', () => {
    const base = { matricula: d('2025-03-10'), licencaMeses: 0, prorrogacaoMeses: 0 };
    const tipos = (extra) => calculaPrazos(regras('mestrado'), { ...base, ...extra }).avisos.map((a) => a.tipo);
    expect(tipos({ dataDefesa: d('2027-04-01') })).toEqual(['defesaDepoisDoPrazo']); // depois de 10/03/2027
    expect(tipos({ dataDefesa: d('2026-01-01') })).toEqual(['defesaAntesDoMinimo']); // antes de 10/03/2026
    expect(tipos({ dataQualificacao: d('2027-01-01') })).toEqual(['qualificacaoDepoisDoPrazo']); // depois de 10/11/2026
  });
});
