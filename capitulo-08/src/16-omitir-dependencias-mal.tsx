// Capítulo 8 · Errores frecuentes con useEffect › Omitir dependencias para "optimizar"
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [filtro, setFiltro] = useState('')

  // MAL: 'filtro' no está en las dependencias
  // para "no lanzar tantas peticiones"
  useEffect(() => {
    fetch(`/api/items?filtro=${filtro}`)
      .then(/* ... */)
  }, []) // ← intento de "optimización" que es un bug

  // Añadido
  return <input value={filtro} onChange={(e) => setFiltro(e.target.value)} />
}
