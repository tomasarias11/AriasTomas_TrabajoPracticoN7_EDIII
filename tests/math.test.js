const { factorial } = require('../src/math');

test('calcula correctamente el factorial de un número entero positivo', () => {
  expect(factorial(5)).toBe(120);
});

test('devuelve error si el número es negativo', () => {
  expect(() => factorial(-3)).toThrow('El número debe ser un entero positivo');
});

test('devuelve error si el valor no es un número entero', () => {
  expect(() => factorial(3.5)).toThrow('El número debe ser un entero positivo');
});
