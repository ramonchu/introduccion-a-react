// Capítulo 8 · useEffect vs. manejo de eventos
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  // MAL: useEffect para reaccionar a un clic
  const [enviado, setEnviado] = useState(false)

  useEffect(() => {
    if (enviado) {
      fetch('/api/usuarios', { /* ... */ })
      setEnviado(false)
    }
  }, [enviado])

  return <button onClick={() => setEnviado(true)}>Enviar</button> // Añadido
}
