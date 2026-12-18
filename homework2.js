// Nombre y Apellido: Lautaro Huarte
// Curso: 6° Año
// Grupo: No especificado
// Taller de Programacion III
// Departamento de Informatica - EEST n°1 - Raul Scalabrini Ortiz

// Trabajo Practico N°2
// No cambies los nombres de las funciones.

function obtenerMayor(x, y) {
  x = Number(x);
  y = Number(y);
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
  numero = Number(numero);
  return numero === 10 || numero === 5;
}

function estaEnRango(numero) {
  numero = Number(numero);
  return numero > 20 && numero < 50;
}

function esEntero(numero) {
  if (typeof numero !== "number" && (typeof numero !== "string" || numero.trim() === "")) return false;
  numero = Number(numero);
  return Number.isFinite(numero) && Math.floor(numero) === numero;
}

function fizzBuzz(numero) {
  numero = Number(numero);
  if (numero % 3 === 0 && numero % 5 === 0) return "fizzbuzz";
  if (numero % 3 === 0) return "fizz";
  if (numero % 5 === 0) return "buzz";
  return numero;
}

function esPrimo(numero) {
  numero = Number(numero);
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


