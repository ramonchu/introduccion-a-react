// Capítulo 9 · Dividir el contexto para mejorar el rendimiento › Dos hooks especializados
import { useCarritoDispatch } from "./carrito-context" // Añadido
import type { Producto } from "./carrito"

function BotonCompra({ producto }: { producto: Producto }) {
  // Solo consume dispatch — nunca re-renderiza por cambios de estado
  const dispatch = useCarritoDispatch()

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

export default BotonCompra // Añadido
