// Capítulo 7 · Inicialización diferida del estado
import { useState } from 'react' // Añadido

// Añadido: la función que el libro da por supuesta y los dos
// componentes que dan contexto a los fragmentos
function parsearDatosGuardados(): string[] {
  console.log('parsearDatosGuardados')
  return JSON.parse(localStorage.getItem('items') ?? '[]')
}

function EnCadaRender() {
  const [items, setItems] = useState(
    parsearDatosGuardados() // se ejecuta en CADA render
  )
  return ( // Añadido
    <button onClick={() => setItems([...items, 'x'])}>
      En cada render: {items.length}
    </button>
  )
}

function SoloAlPrincipio() { // Añadido
  const [items, setItems] = useState(
    () => parsearDatosGuardados() // se ejecuta SOLO en el primer render
  )
  return ( // Añadido
    <button onClick={() => setItems([...items, 'x'])}>
      Solo en el primero: {items.length}
    </button>
  )
}

export default function Ejemplo() {
  return (
    <>
      <EnCadaRender />
      <SoloAlPrincipio />
    </>
  )
}
