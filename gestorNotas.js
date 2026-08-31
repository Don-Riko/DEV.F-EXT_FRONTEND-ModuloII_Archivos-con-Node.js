// gestorNotas.js
// -----------------------------------------------------------------------------
// MÓDULO DE LÓGICA
// Gestor de notas personales con el módulo `fs` de Node.js.
// Lee, escribe y elimina notas almacenadas en un archivo JSON (notas.json).
// Escrito con ECMAScript (ES6+): import/export, arrow functions, const/let.
// -----------------------------------------------------------------------------

import fs from "node:fs";
import path from "node:path";

// Ruta del archivo de notas (en la raíz del proyecto).
const filePath = path.resolve("notas.json");

/**
 * Lee y parsea todas las notas del archivo. Si el archivo no existe o está
 * dañado, devuelve un arreglo vacío (manejo de errores robusto).
 * @returns {Array<{titulo: string, contenido: string, fecha?: string}>}
 */
export const leerNotas = () => {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const data = fs.readFileSync(filePath, "utf8");
    const notas = JSON.parse(data);
    return Array.isArray(notas) ? notas : [];
  } catch {
    // Archivo con JSON inválido: lo tratamos como vacío para no romper la app.
    console.warn("⚠️  notas.json está dañado; se ignora su contenido.");
    return [];
  }
};

/**
 * Guarda el arreglo de notas en el archivo, con formato JSON legible.
 * @param {Array} notas
 */
const guardarNotas = (notas) => {
  fs.writeFileSync(filePath, JSON.stringify(notas, null, 2), "utf8");
};

/**
 * Agrega una nueva nota (título + contenido) y la guarda en el archivo.
 * Evita títulos duplicados (extra).
 * @param {string} titulo
 * @param {string} contenido
 * @returns {{ok: boolean, mensaje: string}}
 */
export const agregarNota = (titulo, contenido) => {
  const t = String(titulo ?? "").trim();
  const c = String(contenido ?? "").trim();

  if (t === "") {
    return { ok: false, mensaje: "El título no puede estar vacío." };
  }

  const notas = leerNotas();

  // Evitar duplicados por título (comparación insensible a mayúsculas).
  const existe = notas.some(
    (nota) => nota.titulo.toLowerCase() === t.toLowerCase()
  );
  if (existe) {
    return { ok: false, mensaje: `Ya existe una nota con el título "${t}".` };
  }

  const nuevaNota = {
    titulo: t,
    contenido: c,
    fecha: new Date().toISOString(),
  };
  notas.push(nuevaNota);
  guardarNotas(notas);

  return { ok: true, mensaje: `Nota "${t}" agregada con éxito.` };
};

/**
 * Devuelve todas las notas guardadas.
 * @returns {Array}
 */
export const listarNotas = () => leerNotas();

/**
 * Elimina una nota por su título (comparación insensible a mayúsculas).
 * @param {string} titulo
 * @returns {{ok: boolean, mensaje: string}}
 */
export const eliminarNota = (titulo) => {
  const t = String(titulo ?? "").trim();
  const notas = leerNotas();

  if (notas.length === 0) {
    return { ok: false, mensaje: "No hay notas para eliminar." };
  }

  const notasRestantes = notas.filter(
    (nota) => nota.titulo.toLowerCase() !== t.toLowerCase()
  );

  if (notasRestantes.length === notas.length) {
    return { ok: false, mensaje: `No se encontró ninguna nota con el título "${t}".` };
  }

  guardarNotas(notasRestantes);
  return { ok: true, mensaje: `Nota "${t}" eliminada.` };
};

/**
 * Elimina TODAS las notas borrando el archivo (extra).
 * @returns {{ok: boolean, mensaje: string}}
 */
export const vaciarNotas = () => {
  if (!fs.existsSync(filePath)) {
    return { ok: false, mensaje: "No hay archivo de notas que borrar." };
  }
  fs.unlinkSync(filePath);
  return { ok: true, mensaje: "Todas las notas fueron eliminadas." };
};

// Exportamos la ruta por si otras capas quieren mostrarla.
export const RUTA_NOTAS = filePath;
