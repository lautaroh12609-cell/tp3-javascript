// Nombre y Apellido: Lautaro Huarte
// Curso: 6° Año
// Grupo: No existe
// Taller de laboratorio de desarrollo de webs estaticas

// Trabajo Practico N°2
// No cambies los nombres de las funciones.

function obtenerMayor(x, y) {
  if (x >= y) return x;
  return y;
}

function saludo(idioma) {
  if (idioma === "aleman") return "Guten Tag!";
  if (idioma === "mandarin") return "Ni Hao!";
  if (idioma === "ingles") return "Hello!";
  return "Hola!";
}

function esDiezOCinco(numero) {
  return numero === 10 || numero === 5;
}

function estaEnRango(numero) {
  return numero > 20 && numero < 50;
}

function esEntero(numero) {
  return Number.isFinite(numero) && Math.floor(numero) === numero;
}

function fizzBuzz(numero) {
  if (numero % 3 === 0 && numero % 5 === 0) return "fizzbuzz";
  if (numero % 3 === 0) return "fizz";
  if (numero % 5 === 0) return "buzz";
  return numero;
}

function esPrimo(numero) {
  if (!Number.isFinite(numero) || Math.floor(numero) !== numero || numero < 2) return false;

  for (let divisor = 2; divisor <= Math.sqrt(numero); divisor += 1) {
    if (numero % divisor === 0) return false;
  }

  return true;
}

// No modificar nada debajo de esta línea
module.exports = {
  obtenerMayor,
  saludo,
  esDiezOCinco,
  estaEnRango,
  esEntero,
  fizzBuzz,
  esPrimo,
};


