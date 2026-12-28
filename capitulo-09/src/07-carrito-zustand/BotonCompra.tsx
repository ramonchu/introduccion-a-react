// Capítulo 9 · Migrar a Zustand cuando Context no es suficiente › Consumo selectivo en los componentes
// BotonCompra.tsx
import { useCarritoStore, type Producto } from "./carrito-store"

export default function BotonCompra({ producto }: { producto: Producto }) {
  // Solo selecciona la función añadir
  const añadir = useCarritoStore((s) => s.añadir)

  return (
    <button onClick={() => añadir(producto)}>
      Añadir al carrito
    </button>
  )
}
