// Capítulo 13 · Inputs controlados
import { useState } from 'react'

function CampoSimple() {
  const [nombre, setNombre] = useState('')

  return (
    <input
      type="text"
      value={nombre}
      onChange={(e) => setNombre(e.target.value)}
    />
  )
}

export default CampoSimple // Añadido
