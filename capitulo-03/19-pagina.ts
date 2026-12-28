// Capítulo 3 · Tipos utilitarios personalizados con genéricos › El tipo Pagina
type Pagina<T> = {
  items: T[]
  total: number
  pagina: number
  porPagina: number
}

interface Articulo {
  id: number
  titulo: string
  autor: string
}

const paginaArticulos: Pagina<Articulo> = {
  items: [
    { id: 1, titulo: 'TypeScript básico', autor: 'Ana' },
    { id: 2, titulo: 'React desde cero', autor: 'Luis' },
  ],
  total: 47,
  pagina: 1,
  porPagina: 10,
}

console.log(
  `Mostrando ${paginaArticulos.items.length} de ${paginaArticulos.total}`
)
console.log(`Página ${paginaArticulos.pagina}`)
