function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('El número debe ser un entero positivo');
  }
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}

module.exports = { factorial };
