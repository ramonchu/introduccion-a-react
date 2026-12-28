# Introducción a React: código de los ejemplos

Código de acompañamiento del libro *Introducción a React. TypeScript,
Vite y React desde cero* (edición de diciembre de 2026), de Ramón
Arnau: los ejemplos de los quince capítulos, listos para ejecutar, y
TaskFlow, el proyecto final, completo.

Ficha del libro: <https://ramonarnau.com/libros/introduccion-a-react>

El código se entiende con el libro al lado: aquí está lo que se
ejecuta, y en el texto, por qué y en qué orden.

## Qué hay

| Carpeta | Capítulo | Contenido |
|---|---|---|
| `capitulo-01` | 1. Tipos y anotaciones | `hola.ts` y 29 ficheros `.ts`, uno por ejemplo |
| `capitulo-02` | 2. Interfaces y objetos | 23 ficheros `.ts` |
| `capitulo-03` | 3. Genéricos y tipos de utilidad | 22 ficheros `.ts` |
| `capitulo-04` | 4. Vite | El primer proyecto, el de variables de entorno, imágenes, SVG y JSON, y los ficheros de despliegue |
| `capitulo-05` | 5. Componentes y JSX | 22 ejemplos |
| `capitulo-06` | 6. Props y eventos | 17 ejemplos |
| `capitulo-07` | 7. Estado con useState | 24 ejemplos |
| `capitulo-08` | 8. useEffect | 21 ejemplos |
| `capitulo-09` | 9. Contexto y useReducer | El tema y el carrito en siete pasos, hasta Zustand |
| `capitulo-10` | 10. Hooks avanzados | 12 ejemplos y los hooks `useLocalStorage`, `useFetch`, `useDebounce` y `useWindowSize` |
| `capitulo-11` | 11. Enrutamiento con React Router | La tienda en tres pasos y los ficheros de despliegue |
| `capitulo-12` | 12. Rutas anidadas | El panel de administración en ocho pasos |
| `capitulo-13` | 13. Formularios | 20 ejemplos: a mano, con react-hook-form y con Zod |
| `capitulo-14` | 14. Peticiones HTTP: Axios y TanStack Query | El cliente, las funciones de `api/` y 13 ejemplos |
| `capitulo-15/taskflow` | 15. Proyecto final: TaskFlow | La aplicación, su API de pruebas y sus tests |

Los capítulos 1 a 14 comparten un solo `package.json`, el de la raíz.
TaskFlow es un proyecto aparte, como en el libro. `comun/Indice.tsx` es
la lista de ejemplos que verás al abrir un capítulo; no sale en el
libro.

## Requisitos

- Node.js 24 (probado con la 24.13.0).
- Conexión a internet para instalar las dependencias y para los
  ejemplos de los capítulos 8, 10, 11 y 14 que piden datos a
  `jsonplaceholder.typicode.com` y `dummyjson.com`.

## Cómo se ejecuta

```bash
git clone https://github.com/ramonchu/introduccion-a-react.git
cd introduccion-a-react
npm ci
```

**Capítulos 1 a 3.** Cada fichero se lanza por separado:

```bash
npx tsx capitulo-01/hola.ts
```

`tsx` no comprueba los tipos; lo hace `npm run tipos`, para todos los
capítulos a la vez. Donde el texto deja una línea comentada con su
error, quita el comentario y ejecuta `npm run tipos`.

**Capítulos 5 a 10, 13 y 14.** Arranca el capítulo y elige el ejemplo en
la página:

```bash
npm run dev capitulo-05
```

Arranca un capítulo cada vez: todos comparten la caché de Vite, y con
dos a la vez alguna página puede quedar en blanco.

Cada ejemplo está en `src/`, en un fichero o, si son varios, en una
carpeta. Muchos escriben en la consola del navegador: tenla abierta.

**Capítulos 4, 11 y 12.** Aquí el libro hace crecer un proyecto, así que
cada paso es una carpeta con el proyecto entero en ese punto, y las
rutas son las del texto:

```bash
npm run dev capitulo-12/05-rutas-protegidas
```

| Paso | Qué añade | Abre |
|---|---|---|
| `capitulo-04/01-primer-proyecto` | El proyecto recién creado | `/` |
| `capitulo-04/02-entorno-y-recursos` | `.env`, imágenes, SVG y JSON | `/` |
| `capitulo-11/01-primeras-rutas` | `Routes`, `Route` y `Link` | `/` |
| `capitulo-11/02-parametros-de-url` | `NavLink` y `useParams` | `/productos` |
| `capitulo-11/03-tienda` | El resto del capítulo: datos, búsqueda, 404, `useNavigate` y el estado de navegación | `/` |
| `capitulo-12/01-layout-con-outlet` | `AdminLayout` y sus páginas | `/admin/usuarios` |
| `capitulo-12/02-contexto-y-ruta-indice` | Contexto de `Outlet` y ruta índice | `/admin` |
| `capitulo-12/03-lazy-loading` | `React.lazy` y `Suspense` | `/admin` |
| `capitulo-12/04-error-boundary` | `ErrorBoundary` | `/admin` |
| `capitulo-12/05-rutas-protegidas` | `AuthContext` y `RutaProtegida` | `/admin` |
| `capitulo-12/06-router-en-su-archivo` | `router.tsx` | `/admin` |
| `capitulo-12/07-dos-layouts` | Parte pública y área privada | `/` |
| `capitulo-12/08-guardian-y-layout` | `PrivateLayout` como guardián | `/` |

**Capítulo 15, TaskFlow.** Necesita dos terminales. En la primera, la
API de pruebas:

```bash
cd capitulo-15/taskflow
npm ci
node servidor/api.mjs
```

Y en la segunda, la aplicación:

```bash
cd capitulo-15/taskflow
npm run dev
```

Entra con `ada@taskflow.dev` y la contraseña `1234`, las que están
escritas en el código de ejemplo.

## Cómo se prueba

En la raíz, los tipos de los capítulos 1 a 14, la ejecución de los
ejemplos de TypeScript y la compilación con Vite de cada carpeta:

```bash
npm test
```

En `capitulo-15/taskflow`, la compilación y los dos tests del capítulo:

```bash
npm run build
npm test -- --run
```

## Cómo leer los ficheros

La primera línea dice de qué apartado sale el ejemplo; en TaskFlow es la
ruta del fichero, como en el libro. El código es el
del libro, y lo que no está en él lleva un comentario que empieza por
«Añadido»: casi siempre el `export default` que permite mostrarlo, o el
componente que rodea a un fragmento suelto. Los ficheros `index.html`,
`index.css` y `.json` de datos son también añadidos, menos los que
copia el texto.

Los ficheros que acaban en `-mal` son los que el libro pone como
error. Funcionan mal a propósito: `11-bucle-infinito-mal.tsx` y
`13-funcion-como-dependencia-mal.tsx`, en el capítulo 8, piden datos sin
parar hasta que eliges otro ejemplo.

Otros dos ejemplos se salen de lo normal:

- `capitulo-01/21-any.ts` acaba con un `TypeError`, que es lo que
  explica el texto.
- `capitulo-01/24-as-solo-navegador.ts` necesita un navegador; aquí solo
  se comprueban sus tipos.

Los `/api/...` del capítulo 8 responden con ficheros fijos de
`capitulo-08/public/api`: devuelven lo mismo sea cual sea la página o el
filtro.

## Despliegue

Los ficheros de configuración de los capítulos 4 y 11 están en su
carpeta `despliegue`. En un proyecto tuyo, `_redirects` va en `public/`,
y `vercel.json` y `netlify.toml`, en la raíz. Para ver el efecto de
`base` en GitHub Pages:

```bash
npx vite build capitulo-04/01-primer-proyecto --config capitulo-04/despliegue/vite.config.github-pages.ts
```

`capitulo-11/despliegue/nginx.conf` pone alrededor del fragmento del
libro el bloque `server` que le hace falta.

## Diferencias con la edición impresa

El código no tiene correcciones: es el de la edición impresa. Cambia
cómo está repartido:

- Cuando el texto llama igual a dos versiones de un fichero, aquí van
  en carpetas distintas o con otro nombre. En el capítulo 4, el segundo
  `src/config.ts` es `config-json.ts`, y los dos `Boton`,
  `BotonConUrl.tsx` y `BotonConComponente.tsx`. En el 14, la variante
  para producción de `cliente.ts` es `cliente-produccion.ts`.
- El `vite.config.ts` de la raíz es el del capítulo 4 con el plugin de
  SVG, y sirve a todos los capítulos.
- En los capítulos 5 a 10, 13 y 14, `src/App.tsx` es la lista de
  ejemplos.
- No están los ejemplos que no compilan a propósito (en el capítulo 5,
  dos elementos raíz, `<tarjeta />`, el `if` dentro de JSX y el
  componente sin `export`), los esquemas de sintaxis que un ejemplo
  completo desarrolla después, el fragmento de `HashRouter` del
  capítulo 11 ni la primera versión del `vite.config.ts`
  de TaskFlow, que el propio capítulo sustituye.

## Versiones

| Pieza | Versión |
|---|---|
| Node.js | 24.13.0 |
| TypeScript | 7.1.2 |
| React | 19.3.1 |
| Vite | 8.4.4 |
| React Router | 8.5.5 |
| Axios | 1.22.0 |
| TanStack Query | 5.108.8 |
| react-hook-form, Zod y `@hookform/resolvers` | 7.93.0, 4.6.7 y 7.0.22 |
| Zustand | 5.1.0 |
| Vitest y jsdom | 5.1.2 y 29.1.1 |

Son las versiones mayores que fija el libro. Las demás dependencias
están en cada `package.json`, y el árbol completo, en su
`package-lock.json`.

## Licencia

El código de este repositorio se publica con la licencia MIT (ver
`LICENSE`): puedes usarlo, copiarlo y cambiarlo libremente. El texto del
libro no forma parte de este repositorio.
