// Capítulo 3 · Genéricos con valor por defecto › Cuándo mejora la ergonomía
type ApiResponse<T = unknown> = {
  datos: T
  exito: boolean
  mensaje: string
}

// Para respuestas donde no te importa el tipo de datos
function crearError(mensaje: string): ApiResponse {
  return {
    datos: null,
    exito: false,
    mensaje,
  }
}

// Para respuestas tipadas, lo especificas
function crearExito<T>(datos: T): ApiResponse<T> {
  return {
    datos,
    exito: true,
    mensaje: 'OK',
  }
}

const error = crearError('No autorizado')
const exito = crearExito({ id: 1, nombre: 'Ana' })

console.log(error.mensaje)
console.log(exito.datos.nombre)
