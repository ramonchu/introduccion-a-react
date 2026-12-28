// Capítulo 3 · Interfaces genéricas
interface Respuesta<T> {
  datos: T
  error: string | null
  codigo: number
}

const ok: Respuesta<string> = {
  datos: "Todo bien",
  error: null,
  codigo: 200,
}

console.log(ok.datos.toUpperCase())
