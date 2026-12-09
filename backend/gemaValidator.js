function validarGema(nome, cor) {
  if (!nome || typeof nome !== 'string' || nome.trim() === '') {
    return { valido: false, erro: 'Nome da gema é obrigatório.' };
  }
  if (!cor || typeof cor !== 'string' || cor.trim() === '') {
    return { valido: false, erro: 'Cor da gema é obrigatória.' };
  }
  if (nome.trim().length > 50) {
    return { valido: false, erro: 'Nome deve ter no máximo 50 caracteres.' };
  }
  if (cor.trim().length > 50) {
    return { valido: false, erro: 'Cor deve ter no máximo 50 caracteres.' };
  }
  return { valido: true };
}

function formatarGema(nome, cor) {
  const formatar = (texto) =>
    texto.trim().charAt(0).toUpperCase() + texto.trim().slice(1).toLowerCase();

  return {
    nome: formatar(nome),
    cor: formatar(cor)
  };
}

function validarId(id) {
  const numero = Number(id);
  return Number.isInteger(numero) && numero > 0;
}

module.exports = { validarGema, formatarGema, validarId };