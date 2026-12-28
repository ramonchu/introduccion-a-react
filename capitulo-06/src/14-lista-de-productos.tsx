// Capítulo 6 · Pasar funciones como props (callbacks) › Ejemplo: lista de productos
type ProductoProps = {
  id: number
  nombre: string
  precio: number
  onAnadir: (id: number) => void
}

function Producto({
  id,
  nombre,
  precio,
  onAnadir,
}: ProductoProps) {
  return (
    <div className="producto">
      <span>{nombre}</span>
      <span>{precio} €</span>
      <button onClick={() => onAnadir(id)}>
        Añadir al carrito
      </button>
    </div>
  )
}
// Añadido: aquí empieza el segundo bloque del apartado
interface ProductoData {
  id: number
  nombre: string
  precio: number
}

const catalogo: ProductoData[] = [
  { id: 1, nombre: "Teclado mecánico", precio: 89.99 },
  { id: 2, nombre: "Ratón inalámbrico", precio: 45.0 },
  { id: 3, nombre: "Monitor 27\"", precio: 320.0 },
]

function ListaProductos() {
  function handleAnadir(id: number) {
    console.log(`Producto ${id} añadido al carrito`)
    // Aquí actualizarías el estado del carrito
    // (lo veremos en el capítulo de useState)
  }

  return (
    <div>
      <h2>Catálogo</h2>
      {catalogo.map((producto) => (
        <Producto
          key={producto.id}
          id={producto.id}
          nombre={producto.nombre}
          precio={producto.precio}
          onAnadir={handleAnadir}
        />
      ))}
    </div>
  )
}

// Añadido: tipo que da contexto a las firmas de «Tipado del callback»
export type FirmasDeCallback = {
  // Callback que devuelve un booleano
  onValidar: (valor: string) => boolean

  // Callback sin parámetros
  onCerrar: () => void

  // Callback con objeto complejo
  onSeleccionar: (producto: ProductoData) => void
} // Añadido

export default ListaProductos // Añadido
