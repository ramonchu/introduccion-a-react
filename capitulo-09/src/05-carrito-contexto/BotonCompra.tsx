// Capítulo 9 · Contexto + useReducer
// BotonCompra.tsx
import { useCarrito } from "./carrito-context"
import type { Producto } from "./carrito"

export default function BotonCompra({ producto }: { producto: Producto }) {
  const { dispatch } = useCarrito()

  return (
    <button
      onClick={() =>
        dispatch({ type: "AÑADIR", producto })
      }
    >
      Añadir al carrito
    </button>
  )
}
