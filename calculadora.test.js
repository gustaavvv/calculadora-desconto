const calcularDesconto = require("./calculadora");

test("Teste 1 - Sem desconto", () => {
  expect(calcularDesconto(50)).toBe(50);
});

test("Teste 2 - Desconto de 10%", () => {
  expect(calcularDesconto(200)).toBe(180);
});

test("Teste 3 - Desconto de 20%", () => {
  expect(calcularDesconto(600)).toBe(480);
});

test("Teste 4 - Cliente VIP", () => {
  expect(calcularDesconto(200, true)).toBe(170);
});

test("Teste 5 - Valor negativo lança erro", () => {
  expect(() => calcularDesconto(-100)).toThrow("Valor não pode ser negativo");
});