# 📝 Gestor de Notas Personales — Manejo de Archivos con Node.js

Proyecto del **Módulo II (Frontend)** de DEV.F. Es un programa de **Node.js** que administra notas
personales usando el módulo **`fs`**: permite **crear**, **listar** y **eliminar** notas, que se
almacenan en un archivo **`notas.json`**.

El código parte del [gist de ejemplo del sensei](https://gist.github.com/heladio-devf-mx/77c019aac7b6b2247c4d8d6c724d6863).

## 🧩 El problema

Una app para guardar notas rápidas (recordatorios). Debe permitir:

1. **Crear** una nueva nota (título + contenido) y guardarla en un archivo.
2. **Listar** todas las notas existentes.
3. **Eliminar** una nota específica según su título.

Las notas se guardan en `notas.json` con este formato:

```json
[
  { "titulo": "Compras", "contenido": "Comprar leche y pan." },
  { "titulo": "Trabajo", "contenido": "Terminar reporte semanal." }
]
```

## 📂 Estructura del proyecto

```
.
├── gestorNotas.js          # LÓGICA: operaciones con fs (agregar / listar / eliminar + extras)
├── cli.js                  # INTERACCIÓN: interfaz de línea de comandos (argumentos)
├── src/
│   └── app.js              # DEMO: ejecución de ejemplo que muestra el flujo completo
├── web/
│   └── notasWeb.js         # Demo web (simula fs con localStorage en el navegador)
├── index.html              # Página de demostración para GitHub Pages
├── package.json            # Configuración del proyecto (ESM)
└── .github/workflows/      # Workflow de despliegue a GitHub Pages
```

> La **lógica** de manejo de archivos (`gestorNotas.js`) está **separada** de las capas de
> interacción (`cli.js` y `src/app.js`).

## 🚀 Cómo ejecutar (Node.js)

> ⚠️ Este es un proyecto de **backend**: las operaciones con `fs` sólo funcionan en Node.js
> (no en el navegador). La demo web es una **simulación** (ver más abajo).

### Demo automática
```bash
npm start
# o
node src/app.js
```

### Interfaz de línea de comandos (CLI)
```bash
# Agregar una nota
node cli.js agregar "Compras" "Comprar leche y pan."

# Listar todas las notas
node cli.js listar

# Eliminar una nota por su título
node cli.js eliminar "Compras"

# Ayuda
node cli.js ayuda
```

Las notas se guardan/leen desde `notas.json` en la raíz del proyecto (se crea automáticamente).

## 🌐 Demo en vivo (GitHub Pages)

👉 **https://don-riko.github.io/DEV.F-EXT_FRONTEND-ModuloII_Archivos-con-Node.js/**

GitHub Pages sirve contenido estático y **no tiene sistema de archivos**, por lo que la web **simula**
el gestor guardando las notas en `localStorage` del navegador. Es sólo una demostración visual del
mismo flujo (crear / listar / eliminar); la solución oficial del proyecto es la de **Node.js + `fs`**.

## 🧠 Conceptos aplicados

- Módulo **`fs`**: `existsSync`, `readFileSync`, `writeFileSync`, `unlinkSync`.
- Serialización con **`JSON.stringify` / `JSON.parse`**.
- `Array.filter`, `Array.find` para gestionar las notas.
- Arrow functions, `const`/`let`, template literals y módulos (ES6+, `import`/`export`).

## ✨ Extras añadidos

- **CLI** con argumentos (`agregar`, `listar`, `eliminar`, `ayuda`).
- Evita **títulos duplicados** y reporta si la nota a eliminar no existía.
- Manejo de errores (JSON corrupto, archivo inexistente) y **fecha de creación** en cada nota.
- Función para **vaciar** todas las notas y demo web con `localStorage`.

## 📜 Licencia

MIT
