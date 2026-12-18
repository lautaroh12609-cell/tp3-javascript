async function mostrarCodigo(nombreArchivo) {
  const bloqueCodigo = document.querySelector("#codigo");

  try {
    const respuesta = await fetch(`./${nombreArchivo}`);
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${nombreArchivo}.`);
    bloqueCodigo.textContent = await respuesta.text();
  } catch (error) {
    bloqueCodigo.textContent = error.message;
  }
}

mostrarCodigo("homework2.js");
