// Capítulo 8 · Sincronizar con recursos externos › IntersectionObserver: carga perezosa
import { useEffect, useRef, useState } from 'react'

function ImagenPerezosa({ src, alt }: { src: string; alt: string }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observer.disconnect() // ya no necesitamos observar
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(elemento)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ minHeight: 200 }}>
      {visible
        ? <img src={src} alt={alt} />
        : <div className="placeholder" />
      }
    </div>
  )
}

// Añadido: uso del componente; la imagen se carga al bajar
export default function Ejemplo() {
  return (
    <>
      <p style={{ height: '120vh' }}>Baja para ver la imagen.</p>
      <ImagenPerezosa src="/foto.svg" alt="Un círculo" />
    </>
  )
}
