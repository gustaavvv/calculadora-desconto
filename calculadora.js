function calcularDesconto(valor, vip = false) {
  if (valor < 0) {
    throw new Error("Valor não pode ser negativo");
  }

  let desconto = 0;

  if (valor >= 100 && valor <= 500) {
    desconto = 0.10;
  } else if (valor > 500) {
    desconto = 0.20;
  }

  if (vip) {
    desconto += 0.05;
  }

  return parseFloat((valor * (1 - desconto)).toFixed(2));
}

module.exports = calcularDesconto;