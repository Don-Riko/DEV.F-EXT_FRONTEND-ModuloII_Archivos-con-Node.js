// cli.js
// -----------------------------------------------------------------------------
// CAPA DE INTERACCIÓN POR LÍNEA DE COMANDOS
// Permite usar el gestor de notas desde la terminal con argumentos.
//
// Uso:
//   node cli.js agregar "Título" "Contenido"
//   node cli.js listar
//   node cli.js eliminar "Título"
//   node cli.js vaciar
//   node cli.js ayuda
// -----------------------------------------------------------------------------

import {
  agregarNota,
  listarNotas,
  eliminarNota,
  vaciarNotas,
} from "./gestorNotas.js";

// Texto de ayuda.
const mostrarAyuda = () => {
  console.log(`📝 Gestor de Notas — comandos disponibles:

  node cli.js agregar "<título>" "<contenido>"   Crea una nota nueva
  node cli.js listar                              Muestra todas las notas
  node cli.js eliminar "<título>"                 Elimina una nota por su título
  node cli.js vaciar                              Elimina todas las notas
  node cli.js ayuda                               Muestra esta ayuda
`);
};

// Muestra las notas en consola.
const imprimirNotas = () => {
  const notas = listarNotas();
  if (notas.length === 0) {
    console.log("No hay notas guardadas.");
    return;
  }
  console.log(`📒 Tienes ${notas.length} nota(s):`);
  notas.forEach(({ titulo, contenido, fecha }, i) => {
    const cuando = fecha ? new Date(fecha).toLocaleString() : "sin fecha";
    console.log(`  ${i + 1}. [${titulo}] ${contenido}  (${cuando})`);
  });
};

// Lee los argumentos: node cli.js <comando> [args...]
const [, , comando, ...args] = process.argv;

switch (comando) {
  case "agregar": {
    const [titulo, contenido = ""] = args;
    const { mensaje } = agregarNota(titulo, contenido);
    console.log(mensaje);
    break;
  }
  case "listar":
    imprimirNotas();
    break;
  case "eliminar": {
    const [titulo] = args;
    const { mensaje } = eliminarNota(titulo);
    console.log(mensaje);
    break;
  }
  case "vaciar":
    console.log(vaciarNotas().mensaje);
    break;
  case "ayuda":
  case "--help":
  case "-h":
  case undefined:
    mostrarAyuda();
    break;
  default:
    console.log(`Comando desconocido: "${comando}".`);
    mostrarAyuda();
}
