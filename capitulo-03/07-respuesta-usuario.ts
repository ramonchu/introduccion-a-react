// Capítulo 3 · Interfaces genéricas
interface Respuesta<T> {
  datos: T
  error: string | null
  codigo: number
}

interface Usuario {
  nombre: string
  edad: number
}

const resp: Respuesta<Usuario> = {
  datos: { nombre: "Ana", edad: 28 },
  error: null,
  codigo: 200,
}

console.log(resp.datos.nombre)
