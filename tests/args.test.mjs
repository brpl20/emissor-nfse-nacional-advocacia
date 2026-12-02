import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, toCentsDigits, validDateBR, buildLancamento, onlyDigits } from '../scripts/lib/args.mjs';

const config = { servico: { municipioPadrao: 'Cascavel/PR', codigoTributacao: '17.14.01', nbsPadrao: '113012000', descricaoPadrao: 'Serviços advocatícios' }, valores: { aliquotaSimplesNacional: '9,00' } };

test('parseArgs lê pares e flags', () => {
  assert.deepEqual(parseArgs(['--cpf', '1', '--headless', '--valor', '2']), { cpf: '1', headless: true, valor: '2' });
});
test('toCentsDigits aceita formatos BR e US', () => {
  assert.equal(toCentsDigits('1.500,00'), '150000');
  assert.equal(toCentsDigits('1500,5'), '150050');
  assert.equal(toCentsDigits('1500.00'), '150000');
  assert.equal(toCentsDigits('1500'), '150000');
  assert.throws(() => toCentsDigits('abc'));
  assert.throws(() => toCentsDigits('0'));
});
test('validDateBR', () => {
  assert.ok(validDateBR('01/12/2026'));
  assert.ok(!validDateBR('31/02/2026'));
  assert.ok(!validDateBR('2026-12-01'));
});
test('onlyDigits', () => assert.equal(onlyDigits('123.456.789-09'), '12345678909'));
test('buildLancamento usa padrões da config', () => {
  const l = buildLancamento({ cpf: '123.456.789-09', valor: '10,00', data: '01/12/2026' }, config);
  assert.equal(l.servico.nbs, '113012000');
  assert.equal(l.servico.descricao, 'Serviços advocatícios');
  assert.equal(l.valores.valorCents, '1000');
  assert.equal(l.valores.aliquotaSN, '9,00');
});
test('buildLancamento exige CPF e valor', () => {
  assert.throws(() => buildLancamento({}, config), /CPF\/CNPJ[\s\S]*Valor/);
});
