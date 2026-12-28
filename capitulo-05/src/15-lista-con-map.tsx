// Capítulo 5 · Renderizado de listas › map() dentro de JSX
type Producto = {
  id: number
  nombre: string
  precio: number
}

const productos: Producto[] = [
  { id: 1, nombre: 'Teclado', precio: 49 },
  { id: 2, nombre: 'Ratón', precio: 29 },
  { id: 3, nombre: 'Monitor', precio: 299 },
]
// Añadido: aquí empieza el segundo bloque del apartado
function ListaProductos() {
  return (
    <ul>
      {productos.map((producto) => (
        <li key={producto.id}>
          {producto.nombre} — {producto.precio} €
        </li>
      ))}
    </ul>
  )
}

export default ListaProductos // Añadido
