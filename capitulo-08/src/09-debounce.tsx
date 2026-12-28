// Capítulo 8 · Peticiones con debounce › Implementación con useEffect
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      // Solo llega aquí si el usuario lleva
      // 400ms sin escribir
      console.log('Buscar:', busqueda)
    }, 400)

    return () => clearTimeout(timer)
  }, [busqueda])

  // Añadido
  return (
    <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
  )
}
