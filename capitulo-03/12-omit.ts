// Capítulo 3 · Tipos de utilidad › Omit
interface Producto {
  id: number
  nombre: string
  precio: number
  descripcion: string
}

type SinId = Omit<Producto, "id">

const nuevo: SinId = {
  nombre: "Ratón",
  precio: 25,
  descripcion: "Ratón inalámbrico",
}

console.log(nuevo.nombre, nuevo.precio)
