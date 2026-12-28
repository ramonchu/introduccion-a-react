// Capítulo 7 · Actualizaciones funcionales › La forma funcional
import { useState } from 'react' // Añadido

// Añadido: el mismo contador, con la función corregida
export default function Contador() {
  const [count, setCount] = useState(0)

  function tripleIncremento() {
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
  }

  // Añadido
  return (
    <div>
      <p>{count}</p>
      <button onClick={tripleIncremento}>+3</button>
    </div>
  )
}
