// Capítulo 3 · Genéricos con restricciones avanzadas › Garantizar una propiedad id
function encontrarPorId<T extends { id: number }>(
  items: T[],
  id: number
): T | undefined {
  return items.find(item => item.id === id)
}

interface Usuario {
  id: number
  nombre: string
  email: string
}

interface Producto {
  id: number
  nombre: string
  precio: number
}

const usuarios: Usuario[] = [
  { id: 1, nombre: 'Ana', email: 'ana@mail.com' },
  { id: 2, nombre: 'Luis', email: 'luis@mail.com' },
]

const productos: Producto[] = [
  { id: 10, nombre: 'Teclado', precio: 45 },
  { id: 11, nombre: 'Ratón', precio: 25 },
]

const usuario = encontrarPorId(usuarios, 2)
const producto = encontrarPorId(productos, 10)

console.log(usuario?.nombre) // Luis
console.log(producto?.precio) // 45
