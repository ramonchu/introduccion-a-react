// Capítulo 7 · useState: el hook de estado
import { useState } from 'react'

function Contador() {
  const [cuenta, setCuenta] = useState(0)

  return (
    <div>
      <p>Valor: {cuenta}</p>
      <button onClick={() => setCuenta(cuenta + 1)}>
        +
      </button>
      <button onClick={() => setCuenta(cuenta - 1)}>
        -
      </button>
    </div>
  )
}

export default Contador // Añadido
