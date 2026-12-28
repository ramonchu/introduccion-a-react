// Capítulo 2 · Discriminated unions para modelar estados › Por qué este patrón elimina estados imposibles
type EstadoPeticion =
  | { tipo: 'idle' }
  | { tipo: 'cargando' }
  | { tipo: 'exito'; datos: string[] }
  | { tipo: 'error'; mensaje: string }

// Error: 'datos' no existe en el tipo '{ tipo: "cargando" }'
// const mal: EstadoPeticion = { tipo: 'cargando', datos: [] }

// Error: falta 'mensaje' en '{ tipo: "error" }'
// const malError: EstadoPeticion = { tipo: 'error' }

// Esto sí es válido
const correcto: EstadoPeticion = {
  tipo: 'exito',
  datos: ['resultado'],
}

console.log(correcto)
