// Capítulo 9 · useReducer: estado complejo
// CarritoSimple.tsx
import { useReducer } from "react"
import {
  carritoReducer,
  estadoInicial,
  type Producto,
} from "./carrito"

export default function CarritoSimple() {
  const [carrito, dispatch] = useReducer(
    carritoReducer,
    estadoInicial
  )

  const producto: Producto = {
    id: 1,
    nombre: "Camiseta",
    precio: 19.99,
  }

  return (
    <div>
      <p>Total: {carrito.total.toFixed(2)} €</p>
      <p>Artículos: {carrito.productos.length}</p>
      <button
        onClick={() =>
          dispatch({ type: "AÑADIR", producto })
        }
      >
        Añadir camiseta
      </button>
      <button onClick={() => dispatch({ type: "LIMPIAR" })}>
        Vaciar carrito
      </button>
    </div>
  )
}
