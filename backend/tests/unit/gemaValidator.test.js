const { validarGema, formatarGema, validarId } = require('../../gemaValidator');

describe('Testes Unitários - Validador de Gemas', () => {
  test('1. Deve aceitar uma gema com nome e cor válidos', () => {
    const resultado = validarGema('Safira', 'Azul');
    expect(resultado.valido).toBe(true);
  });

  test('2. Deve rejeitar quando o nome está vazio ou ausente', () => {
    const resultado = validarGema('', 'Azul');
    expect(resultado.valido).toBe(false);
    expect(resultado.erro).toBe('Nome da gema é obrigatório.');
  });

  test('3. Deve rejeitar quando a cor está vazia ou ausente', () => {
    const resultado = validarGema('Safira', '   ');
    expect(resultado.valido).toBe(false);
    expect(resultado.erro).toBe('Cor da gema é obrigatória.');
  });

  test('4. Deve rejeitar nome com mais de 50 caracteres', () => {
    const nomeGrande = 'A'.repeat(51);
    const resultado = validarGema(nomeGrande, 'Azul');
    expect(resultado.valido).toBe(false);
    expect(resultado.erro).toBe('Nome deve ter no máximo 50 caracteres.');
  });

  test('5. Deve rejeitar cor com mais de 50 caracteres', () => {
    const corGrande = 'B'.repeat(51);
    const resultado = validarGema('Safira', corGrande);
    expect(resultado.valido).toBe(false);
    expect(resultado.erro).toBe('Cor deve ter no máximo 50 caracteres.');
  });

  test('6. Deve formatar nome e cor removendo espaços e capitalizando', () => {
    const gema = formatarGema('  aMeTiStA  ', '  rOxO ');
    expect(gema).toEqual({ nome: 'Ametista', cor: 'Roxo' });
  });

  test('7. Deve validar IDs numéricos positivos e rejeitar inválidos', () => {
    expect(validarId('1')).toBe(true);
    expect(validarId(10)).toBe(true);
    expect(validarId('0')).toBe(false);
    expect(validarId('-5')).toBe(false);
    expect(validarId('abc')).toBe(false);
  });
});