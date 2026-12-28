// Capítulo 9 · Migrar a Zustand cuando Context no es suficiente › Consumo selectivo en los componentes
// ResumenCarrito.tsx
import { useCarritoStore } from "./carrito-store"

export default function ResumenCarrito() {
  // Solo selecciona los datos que necesita mostrar
  const productos = useCarritoStore((s) => s.productos)
  const total = useCarritoStore((s) => s.total)

  return (
    <aside>
      <p>{productos.length} artículos</p>
      <p>Total: {total.toFixed(2)} €</p>
    </aside>
  )
}
