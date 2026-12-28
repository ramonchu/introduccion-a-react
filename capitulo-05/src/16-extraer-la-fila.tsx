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
// Añadido: aquí empieza el bloque del apartado «Extraer el elemento de lista»
type ProductoProps = {
  producto: Producto
}

function FilaProducto({ producto }: ProductoProps) {
  return (
    <li>
      <strong>{producto.nombre}</strong>
      <span>{producto.precio} €</span>
    </li>
  )
}

function ListaProductos() {
  return (
    <ul>
      {productos.map((p) => (
        <FilaProducto
          key={p.id}
          producto={p}
        />
      ))}
    </ul>
  )
}

// Añadido: componente que da contexto al último fragmento de
// «Usar el índice del array como key»
// Bien: id proveniente de los datos
export function ListaConId() { // Añadido
  return (
    <ul>
      {productos.map((p) => (
        <FilaProducto key={p.id} producto={p} />
      ))}
    </ul>
  )
}

export default ListaProductos // Añadido
