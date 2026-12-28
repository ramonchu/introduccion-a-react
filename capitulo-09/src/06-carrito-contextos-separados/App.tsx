// Capítulo 9 · Contexto + useReducer
// App.tsx
import { CarritoProvider } from "./carrito-context"
import BotonCompra from "./BotonCompra"
import ResumenCarrito from "./ResumenCarrito"

const camiseta = { id: 1, nombre: "Camiseta", precio: 19.99 }

function App() {
  return (
    <CarritoProvider>
      <BotonCompra producto={camiseta} />
      <ResumenCarrito />
    </CarritoProvider>
  )
}

export default App
