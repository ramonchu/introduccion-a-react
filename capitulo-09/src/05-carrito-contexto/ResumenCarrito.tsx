// Capítulo 9 · Contexto + useReducer
// ResumenCarrito.tsx
import { useCarrito } from "./carrito-context"

export default function ResumenCarrito() {
  const { estado } = useCarrito()

  return (
    <aside>
      <p>{estado.productos.length} artículos</p>
      <p>Total: {estado.total.toFixed(2)} €</p>
    </aside>
  )
}
