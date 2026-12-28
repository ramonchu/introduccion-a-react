// Capítulo 10 · useRef: referencias sin re-renderizaciones › Ejemplo 2: guardar el valor anterior de un prop
import { useState } from 'react'

type Props = {
  precio: number
}

function Precio({ precio }: Props) {
  const [anterior, setAnterior] = useState(precio)
  const [tendencia, setTendencia] = useState('')

  // Al cambiar la prop, se apunta durante el render
  if (precio !== anterior) {
    setTendencia(precio > anterior ? ' (sube)' : ' (baja)')
    setAnterior(precio)
  }

  return (
    <p>
      {precio} €{tendencia}
    </p>
  )
}

// Añadido: uso del componente
export default function Ejemplo() {
  const [precio, setPrecio] = useState(10)
  return (
    <>
      <Precio precio={precio} />
      <button onClick={() => setPrecio(precio + 1)}>Subir</button>
      <button onClick={() => setPrecio(precio - 1)}>Bajar</button>
    </>
  )
}
