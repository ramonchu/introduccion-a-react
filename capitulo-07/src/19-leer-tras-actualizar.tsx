// Capítulo 7 · Errores frecuentes con el estado › Leer el estado justo después de actualizarlo
import { useState } from 'react' // Añadido

// Añadido: componentes que dan contexto a los dos fragmentos
function Antes() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
    console.log(count) // ¿Cuánto vale aquí?
  }

  // Añadido
  return <button onClick={handleClick}>Valor anterior: {count}</button>
}

function Despues() {
  const [count, setCount] = useState(0)

  function handleClick() {
    const nuevoCount = count + 1
    setCount(nuevoCount)
    console.log(nuevoCount) // Correcto: imprime el nuevo valor
  }

  // Añadido
  return <button onClick={handleClick}>Valor nuevo: {count}</button>
}

export default function Ejemplo() {
  return (
    <>
      <Antes />
      <Despues />
    </>
  )
}
