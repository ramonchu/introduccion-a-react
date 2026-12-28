// Capítulo 7 · Actualizaciones funcionales
import { useState } from 'react' // Añadido

function Contador() {
  const [count, setCount] = useState(0)

  function tripleIncremento() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }

  return (
    <div>
      <p>{count}</p>
      <button onClick={tripleIncremento}>+3</button>
    </div>
  )
}

export default Contador // Añadido
