// web/notasWeb.js
// -----------------------------------------------------------------------------
// DEMO WEB (navegador) — SIMULACIÓN del gestor de notas
// GitHub Pages no tiene sistema de archivos, por lo que aquí se simula el mismo
// flujo (crear / listar / eliminar) usando `localStorage` en lugar del módulo
// `fs`. La lógica de negocio es equivalente a la de `gestorNotas.js`.
// -----------------------------------------------------------------------------

const CLAVE = "devf-notas";

// --- Capa de "almacenamiento" (equivalente a leer/escribir el archivo) --------

const leerNotas = () => {
  try {
    const data = localStorage.getItem(CLAVE);
    const notas = data ? JSON.parse(data) : [];
    return Array.isArray(notas) ? notas : [];
  } catch {
    return [];
  }
};

const guardarNotas = (notas) => {
  localStorage.setItem(CLAVE, JSON.stringify(notas, null, 2));
};

// --- Lógica de negocio (misma API que gestorNotas.js) -------------------------

const agregarNota = (titulo, contenido) => {
  const t = String(titulo ?? "").trim();
  const c = String(contenido ?? "").trim();
  if (t === "") return { ok: false, mensaje: "El título no puede estar vacío." };

  const notas = leerNotas();
  const existe = notas.some((n) => n.titulo.toLowerCase() === t.toLowerCase());
  if (existe) return { ok: false, mensaje: `Ya existe una nota con el título "${t}".` };

  notas.push({ titulo: t, contenido: c, fecha: new Date().toISOString() });
  guardarNotas(notas);
  return { ok: true, mensaje: `Nota "${t}" agregada con éxito.` };
};

const eliminarNota = (titulo) => {
  const t = String(titulo ?? "").trim();
  const notas = leerNotas();
  const restantes = notas.filter((n) => n.titulo.toLowerCase() !== t.toLowerCase());
  if (restantes.length === notas.length) {
    return { ok: false, mensaje: `No se encontró la nota "${t}".` };
  }
  guardarNotas(restantes);
  return { ok: true, mensaje: `Nota "${t}" eliminada.` };
};

const vaciarNotas = () => {
  localStorage.removeItem(CLAVE);
  return { ok: true, mensaje: "Todas las notas fueron eliminadas." };
};

// --- Interacción con el DOM ---------------------------------------------------

const form = document.getElementById("form-nota");
const inputTitulo = document.getElementById("titulo");
const inputContenido = document.getElementById("contenido");
const msg = document.getElementById("msg");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const btnVaciar = document.getElementById("btn-vaciar");

// Escapa texto para evitar inyección de HTML al renderizar.
const escapar = (texto) =>
  texto.replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
  );

const mostrarMensaje = (texto, tipo) => {
  msg.className = `msg ${tipo}`;
  msg.textContent = texto;
};

const renderizar = () => {
  const notas = leerNotas();
  contador.textContent = notas.length;

  if (notas.length === 0) {
    lista.innerHTML = '<p class="vacio">No hay notas guardadas. ¡Crea tu primera nota! ✨</p>';
    return;
  }

  lista.innerHTML = notas
    .map(({ titulo, contenido, fecha }) => {
      const cuando = fecha ? new Date(fecha).toLocaleString() : "";
      return `
        <li class="nota">
          <div class="cabecera">
            <span class="titulo">${escapar(titulo)}</span>
            <button class="btn-eliminar" data-titulo="${escapar(titulo)}">Eliminar</button>
          </div>
          ${contenido ? `<div class="contenido">${escapar(contenido)}</div>` : ""}
          ${cuando ? `<div class="fecha">🕒 ${cuando}</div>` : ""}
        </li>`;
    })
    .join("");
};

// Guardar nota.
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const { ok, mensaje } = agregarNota(inputTitulo.value, inputContenido.value);
  mostrarMensaje(mensaje, ok ? "ok" : "error");
  if (ok) {
    form.reset();
    inputTitulo.focus();
    renderizar();
  }
});

// Eliminar nota (delegación de eventos).
lista.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-eliminar");
  if (!boton) return;
  const { mensaje } = eliminarNota(boton.dataset.titulo);
  mostrarMensaje(mensaje, "ok");
  renderizar();
});

// Vaciar todas.
btnVaciar.addEventListener("click", () => {
  mostrarMensaje(vaciarNotas().mensaje, "ok");
  renderizar();
});

// Estado inicial.
renderizar();
