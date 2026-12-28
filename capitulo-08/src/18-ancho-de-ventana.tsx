// Capítulo 8 · Sincronizar con recursos externos › Suscribirse a eventos del navegador
import { useEffect, useState } from 'react' // Añadido

function AnchoVentana() {
  const [ancho, setAncho] = useState(
    () => window.innerWidth
  )

  useEffect(() => {
    function handleResize() {
      setAncho(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, []) // sin dependencias: solo monta/desmonta

  return <p>Ancho: {ancho}px</p>
}

export default AnchoVentana // Añadido
