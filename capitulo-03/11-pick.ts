// Capítulo 3 · Tipos de utilidad › Pick
interface Producto {
  id: number
  nombre: string
  precio: number
  descripcion: string
}

type Resumen = Pick<
  Producto,
  "id" | "nombre"
>

const item: Resumen = {
  id: 1,
  nombre: "Teclado",
}

console.log(item.id, item.nombre)
