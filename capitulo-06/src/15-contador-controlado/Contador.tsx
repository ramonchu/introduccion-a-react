// Capítulo 6 · Pasar funciones como props (callbacks) › El patrón de componente controlado vs no controlado
import { useState } from 'react'

type ContadorProps = {
  valor?: number
  onCambio?: (nuevoValor: number) => void
}

function Contador({ valor, onCambio }: ContadorProps) {
  const [interno, setInterno] = useState(0)

  // Si valor llega como prop, el componente es controlado.
  // Si no, muestra su propio estado interno.
  const esControlado = valor !== undefined
  const actual = esControlado ? valor : interno

  function handleIncrementar() {
    const nuevo = actual + 1
    if (!esControlado) {
      setInterno(nuevo)
    }
    onCambio?.(nuevo)
  }

  return (
    <div>
      <span>{actual}</span>
      <button onClick={handleIncrementar}>+</button>
    </div>
  )
}

export { Contador } // Añadido
