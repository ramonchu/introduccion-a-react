// Capítulo 8 · Errores frecuentes con useEffect › Bucle infinito
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [datos, setDatos] = useState<string[]>([])

  // BIEN: solo al montar
  useEffect(() => {
    fetch('/api/items')
      .then(r => r.json())
      .then(d => setDatos(d))
  }, [])

  return <p>{datos.length} elementos</p> // Añadido
}
