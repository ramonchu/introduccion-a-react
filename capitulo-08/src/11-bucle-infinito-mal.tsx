// Capítulo 8 · Errores frecuentes con useEffect › Bucle infinito
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento. Pide sin parar:
// mira la pestaña Red y cambia de ejemplo
export default function Ejemplo() {
  // MAL: bucle infinito
  const [datos, setDatos] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/items')
      .then(r => r.json())
      .then(d => setDatos(d)) // actualiza 'datos'
  }, [datos]) // pero 'datos' está en las dependencias

  return <p>{datos.length} elementos</p> // Añadido
}
