// Capítulo 10 · useRef: referencias sin re-renderizaciones › Ejemplo 1: enfocar un input automáticamente
import { useRef, useEffect } from 'react'

function FormularioBusqueda() {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Buscar..."
    />
  )
}

export default FormularioBusqueda // Añadido
