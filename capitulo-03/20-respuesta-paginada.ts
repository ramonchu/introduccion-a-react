// Capítulo 3 · Tipos utilitarios personalizados con genéricos › Combinando los dos tipos
type ApiResponse<T> = {
  datos: T
  exito: boolean
  mensaje: string
}

type Pagina<T> = {
  items: T[]
  total: number
  pagina: number
  porPagina: number
}

interface Articulo {
  id: number
  titulo: string
}

// ApiResponse que envuelve una página de artículos
type RespuestaPaginada = ApiResponse<Pagina<Articulo>>

const respuesta: RespuestaPaginada = {
  datos: {
    items: [{ id: 1, titulo: 'Intro a TypeScript' }],
    total: 100,
    pagina: 2,
    porPagina: 10,
  },
  exito: true,
  mensaje: 'OK',
}

console.log(respuesta.datos.items[0].titulo)
console.log(respuesta.datos.total)
