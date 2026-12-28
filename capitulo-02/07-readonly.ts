// Capítulo 2 · Propiedades de solo lectura
interface Configuracion {
  readonly host: string
  readonly puerto: number
}

const config: Configuracion = {
  host: "localhost",
  puerto: 3000,
}

console.log(config.host)

// Error: no se puede asignar a 'host'
// porque es de solo lectura
// config.host = "produccion.com"
