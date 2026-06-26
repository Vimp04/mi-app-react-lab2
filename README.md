# Laboratorio 2 — Primeros Componentes con JSX

**Módulo 2 — Programación Web Avanzada**

Este proyecto extiende el `mi-app-react` creado en el Laboratorio 1 con 10 ejercicios sobre **fundamentos de React: JSX, expresiones dinámicas, renderizado condicional, listas con `map`, y composición de componentes**.

## 📋 Objetivos del Laboratorio

1. Crear componentes funcionales que retornan JSX con expresiones dinámicas.
2. Aplicar renderizado condicional con operador ternario y operador lógico `&&`.
3. Renderizar listas de datos con el método `map` y la propiedad `key`.
4. Combinar condicionales y listas para construir interfaces dinámicas.
5. Organizar componentes en archivos independientes con importaciones y exportaciones.

## 📂 Estructura del proyecto

```
mi-app-react/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx                 # Ejercicio 10 — Integración de todos los componentes
│   ├── App.css                 # Estilos del laboratorio completo
│   ├── index.css               # Reset + estilos globales
│   ├── main.jsx                # Punto de entrada de React
│   ├── assets/
│   │   └── react.svg
│   └── components/
│       ├── Perfil.jsx              # Ejercicio 1 — Expresiones dinámicas
│       ├── Clima.jsx               # Ejercicio 2 — Lógica previa al return
│       ├── EstadoPedido.jsx        # Ejercicio 3 — Ternarios + &&
│       ├── MensajeBienvenida.jsx   # Ejercicio 4 — Early return
│       ├── ListaHabilidades.jsx    # Ejercicio 5 — Lista simple con map
│       ├── ListaProductos.jsx      # Ejercicio 6 — Tabla con objetos
│       ├── ListaTareas.jsx         # Ejercicio 7 — filter + map
│       ├── Tarjeta.jsx             # Ejercicio 8 — Tarjeta reutilizable
│       └── Dashboard.jsx           # Ejercicio 9 — Fragment + secciones
├── .eslintrc.cjs
├── .gitignore
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Lista de ejercicios

| # | Archivo | Concepto demostrado |
|---|---------|---------------------|
| 1 | `Perfil.jsx`             | Expresiones dinámicas con `{}` |
| 2 | `Clima.jsx`              | Cálculo de variables antes del `return` |
| 3 | `EstadoPedido.jsx`       | Operador ternario + `&&` |
| 4 | `MensajeBienvenida.jsx`  | Early return con `if` |
| 5 | `ListaHabilidades.jsx`   | `map()` sobre array de strings con `key` |
| 6 | `ListaProductos.jsx`     | Tabla HTML desde array de objetos, estilos en línea |
| 7 | `ListaTareas.jsx`        | `filter()` + `map()` en dos listas separadas |
| 8 | `Tarjeta.jsx`            | Componente visual con badges y estilos condicionales |
| 9 | `Dashboard.jsx`          | `<>...</>` Fragment con múltiples secciones |
| 10| `App.jsx`                | Integración de todos los anteriores |

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos

- Node.js v18+
- npm v9+

### Instalación

```bash
cd mi-app-react
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre **http://localhost:5173** en el navegador. Verás una página con 6 secciones que muestran todos los componentes del laboratorio.

### Build de producción

```bash
npm run build
npm run preview
```

## 🧪 Cómo probar cada ejercicio

Cada componente tiene variables internas que puedes modificar para verificar diferentes comportamientos:

| Ejercicio | Qué cambiar | Qué verificar |
|-----------|-------------|---------------|
| 1 Perfil          | `disponible = false` | El texto cambia a "No disponible" |
| 2 Clima           | `temperatura = 30`   | Sensación pasa a "caluroso" |
| 3 EstadoPedido    | `estado = 'entregado'` | Cambian ícono y mensaje |
| 4 Bienvenida      | `usuario = null`     | Aparece el mensaje de "inicia sesión" |
| 5 Habilidades     | Agregar más items    | El contador se actualiza |
| 6 Productos       | `disponible: false`  | Estado cambia a "Agotado" en rojo |
| 7 Tareas          | `completada: true`   | La tarea pasa a la lista de completadas (tachada) |
| 8 Tarjeta         | `destacado: false`   | Cambia el borde y desaparece el badge ⭐ |
| 9 Dashboard       | Cambiar `leida: true`| La notificación pierde opacidad |

## 📤 Entrega

El laboratorio pide:

> *Se debe entregar un documento con la dirección del repositorio en GitHub con los ejercicios trabajados.*

### Pasos para subir a GitHub

```bash
# 1. Inicializar Git (si no está inicializado)
git init -b main

# 2. Primer commit
git add .
git commit -m "feat: agregar componentes del Laboratorio 2 - JSX"

# 3. Si ya tienes el repo del Lab 1 (recomendado: continuar en el mismo repo)
git push origin main

# 4. Alternativa: crear un repo nuevo solo para el Lab 2
gh repo create mi-app-react-lab2 --public --source=. --remote=origin --push
```

## 📚 Conceptos clave repasados

### JSX
Sintaxis que mezcla HTML con JavaScript. Las expresiones van entre llaves `{ }`.

### Renderizado condicional (3 patrones)
1. **Ternario** `condicion ? a : b` — para mostrar una de dos opciones
2. **Lógico `&&`** `condicion && <JSX/>` — para mostrar u ocultar
3. **Early return** — para cortar el flujo antes del `return` principal

### Renderizado de listas
- Usar `array.map((item) => <JSX key={...} />)`
- La `key` debe ser **única y estable** (idealmente un `id`, no el índice)
- Combinar con `filter()` para sublistas segmentadas

### Fragments
`<> ... </>` permite retornar múltiples elementos hermanos sin un `<div>` envolvente.

---

**Módulo 2 — Programación Web Avanzada · Laboratorio Práctico 2**
