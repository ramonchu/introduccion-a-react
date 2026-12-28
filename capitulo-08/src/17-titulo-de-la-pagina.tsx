// Capítulo 8 · Sincronizar con recursos externos › Actualizar el título de la página
import { useEffect } from 'react' // Añadido

function DetalleProducto({ nombre }: { nombre: string }) {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = `${nombre} — Mi Tienda`

    return () => {
      document.title = tituloAnterior // restaurar al desmontar
    }
  }, [nombre])

  return <h1>{nombre}</h1>
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <DetalleProducto nombre="Teclado" />
}
