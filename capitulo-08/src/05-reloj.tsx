// Capítulo 8 · La función de limpieza (cleanup) › Cancelar un intervalo
import { useState, useEffect } from 'react'

function Reloj() {
  const [segundos, setSegundos] =
    useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setSegundos((s) => s + 1)
    }, 1000)

    return () => {
      clearInterval(id)
    }
  }, [])

  return <p>Segundos: {segundos}</p>
}

export default Reloj // Añadido
