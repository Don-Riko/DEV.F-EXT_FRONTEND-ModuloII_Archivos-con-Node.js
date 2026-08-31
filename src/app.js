// src/app.js
// -----------------------------------------------------------------------------
// CAPA DE DEMOSTRACIÓN (punto de entrada Node)
// Ejecuta un flujo de ejemplo del gestor de notas para ver todas las
// operaciones (agregar, listar, eliminar) en acción.
// Ejecutar con: `npm start` o `node src/app.js`
// -----------------------------------------------------------------------------

import {
  agregarNota,
  listarNotas,
  eliminarNota,
  vaciarNotas,
  RUTA_NOTAS,
} from "../gestorNotas.js";

// Imprime las notas actuales de forma legible.
const mostrarNotas = () => {
  const notas = listarNotas();
  if (notas.length === 0) {
    console.log("   (no hay notas guardadas)");
    return;
  }
  notas.forEach(({ titulo, contenido }, i) => {
    console.log(`   ${i + 1}. ${titulo} — ${contenido}`);
  });
};

const iniciarApp = () => {
  console.log(`🗂️  Archivo de notas: ${RUTA_NOTAS}\n`);

  // Empezamos desde cero para que la demo sea reproducible.
  vaciarNotas();

  // 1) Crear notas.
  console.log("1️⃣  Agregando notas...");
  console.log("   →", agregarNota("Compras", "Comprar leche y pan.").mensaje);
  console.log("   →", agregarNota("Trabajo", "Terminar reporte semanal.").mensaje);
  console.log("   →", agregarNota("Compras", "Nota duplicada.").mensaje); // rechazada

  // 2) Listar notas.
  console.log("\n2️⃣  Listado de notas:");
  mostrarNotas();

  // 3) Eliminar una nota.
  console.log("\n3️⃣  Eliminando la nota 'Compras'...");
  console.log("   →", eliminarNota("Compras").mensaje);
  console.log("   →", eliminarNota("NoExiste").mensaje); // no encontrada

  // Estado final.
  console.log("\n📋 Notas restantes:");
  mostrarNotas();
};

iniciarApp();
