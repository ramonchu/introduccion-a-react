// Capítulo 2 · Discriminated unions para modelar estados › Narrowing con switch
type EstadoPeticion =
  | { tipo: 'idle' }
  | { tipo: 'cargando' }
  | { tipo: 'exito'; datos: string[] }
  | { tipo: 'error'; mensaje: string }

function renderizar(estado: EstadoPeticion): string {
  switch (estado.tipo) {
    case 'idle':
      return 'Esperando...'
    case 'cargando':
      return 'Cargando datos...'
    case 'exito':
      // TypeScript sabe que aquí existe 'datos'
      return `${estado.datos.length} resultados`
    case 'error':
      // TypeScript sabe que aquí existe 'mensaje'
      return `Error: ${estado.mensaje}`
  }
}

const s1: EstadoPeticion = { tipo: 'cargando' }
const s2: EstadoPeticion = { tipo: 'exito', datos: ['Ana', 'Luis'] }

console.log(renderizar(s1))
console.log(renderizar(s2))
