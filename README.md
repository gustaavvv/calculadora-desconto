# Calculadora de Desconto

Atividade de Testes Unitários — DevOps IESB

## Regras de negócio

- Valor < 100 → sem desconto
- Valor entre 100 e 500 → 10% de desconto
- Valor > 500 → 20% de desconto
- Cliente VIP → +5% adicional
- Valor negativo → lança exceção

## Como rodar os testes
```bash
npm install
npm test
```

## Evidências

### Testes passando com 100% de cobertura
![testes](prints/testes.png)
