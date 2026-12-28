// Capítulo 9 · Dividir el contexto para mejorar el rendimiento › Dos hooks especializados
import { contarUnidades } from "./carrito" // Añadido
import { useCarritoEstado } from "./carrito-context"

function ResumenCarrito() {
  // Solo consume el estado — se re-renderiza cuando cambia
  const estado = useCarritoEstado()

  return (
    <aside>
      <p>{contarUnidades(estado.productos)} artículos</p>
      <p>Total: {estado.total.toFixed(2)} €</p>
    </aside>
  )
}

export default ResumenCarrito // Añadido
