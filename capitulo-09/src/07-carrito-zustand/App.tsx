// Añadido: la App del carrito, sin Provider
import BotonCompra from './BotonCompra'
import ResumenCarrito from './ResumenCarrito'

const camiseta = { id: 1, nombre: 'Camiseta', precio: 19.99 }

export default function App() {
  return (
    <>
      <BotonCompra producto={camiseta} />
      <ResumenCarrito />
    </>
  )
}
