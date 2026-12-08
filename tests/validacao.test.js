// Testes de CPF, telefone e e-mail (src/lib/validacao.js). Só dados FICTÍCIOS (CPFs de teste com dígitos válidos).
import { describe, it, expect } from 'vitest';
import { cpfDigits, cpfMask, cpfOk, telFmt, msgCampo, emailOk } from '../src/lib/validacao.js';

const CPF_OK = '52998224725';

describe('CPF', () => {
  it('aceita CPF com dígitos verificadores corretos, com ou sem máscara', () => {
    expect(cpfOk(CPF_OK)).toBe(true);
    expect(cpfOk('529.982.247-25')).toBe(true);
  });
  it('recusa dígito verificador errado', () => expect(cpfOk('52998224726')).toBe(false));
  it('recusa todos os dígitos iguais', () => expect(cpfOk('11111111111')).toBe(false));
  it('recusa tamanho errado', () => { expect(cpfOk('529982')).toBe(false); expect(cpfOk('')).toBe(false); });
  it('extrai só os números', () => expect(cpfDigits('529.982.247-25')).toBe(CPF_OK));
  it('aplica a máscara enquanto digita', () => {
    expect(cpfMask('529')).toBe('529');
    expect(cpfMask('5299')).toBe('529.9');
    expect(cpfMask('5299822')).toBe('529.982.2');
    expect(cpfMask(CPF_OK)).toBe('529.982.247-25');
    expect(cpfMask('529982247259999')).toBe('529.982.247-25');
  });
});

describe('telefone', () => {
  it('formata celular e fixo', () => {
    expect(telFmt('68999990000')).toBe('(68) 99999-0000');
    expect(telFmt('6832261234')).toBe('(68) 3226-1234');
  });
  it('mantém o texto quando não é 10 nem 11 números', () => expect(telFmt(' +351 912 345 678 ')).toBe('+351 912 345 678'));
});

describe('e-mail', () => {
  it('aceita e recusa', () => {
    expect(emailOk('maria@exemplo.invalid')).toBe(true);
    expect(emailOk('maria@exemplo')).toBe(false);
    expect(emailOk('maria exemplo@x.com')).toBe(false);
    expect(emailOk('')).toBe(false);
  });
});

describe('msgCampo (mensagens do gerador de banca)', () => {
  it('CPF', () => {
    expect(msgCampo('cpf', '', false)).toBe('Informe o CPF.');
    expect(msgCampo('cpf', '529982', false)).toBe('CPF incompleto: informe os 11 números.');
    expect(msgCampo('cpf', '52998224726', false)).toBe('CPF inválido. Confira os números.');
    expect(msgCampo('cpf', CPF_OK, false)).toBe('');
    expect(msgCampo('cpf', '', true)).toBe(''); // sem CPF (estrangeiro)
  });
  it('telefone com DDD', () => {
    expect(msgCampo('tel', '', false)).toBe('Preencha este campo.');
    expect(msgCampo('tel', '6899', false)).toBe('Informe o telefone com DDD (10 ou 11 números).');
    expect(msgCampo('tel', '68999990000', false)).toBe('');
    expect(msgCampo('tel', '6832261234', false)).toBe('');
    expect(msgCampo('tel', '+55 68 99999-0000', false)).toBe('');
  });
  it('telefone de estrangeiro', () => {
    expect(msgCampo('tel', '+351 912 345 678', true)).toBe('');
    expect(msgCampo('tel', '123', true)).toBe('Informe o telefone completo, com o código do país.');
  });
  it('e-mail', () => {
    expect(msgCampo('email', 'x', false)).toBe('Informe um e-mail válido.');
    expect(msgCampo('email', 'x@y.com', false)).toBe('');
  });
});
