// Añadido: la lista de ejemplos de un capítulo. No sale en el libro.
// Solo se monta el ejemplo elegido; la elección va en el hash de la URL.
import { useEffect, useState, type ComponentType } from 'react'

type Props = {
  titulo: string
  ejemplos: Record<string, () => Promise<unknown>>
}

function leerHash() {
  return decodeURIComponent(window.location.hash.slice(1))
}

export function Indice({ titulo, ejemplos }: Props) {
  const [elegido, setElegido] = useState(leerHash)
  const [Ejemplo, setEjemplo] = useState<ComponentType | null>(null)

  useEffect(() => {
    const alCambiar = () => setElegido(leerHash())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  useEffect(() => {
    let activo = true
    setEjemplo(null)
    ejemplos[elegido]?.().then((modulo) => {
      const { default: Componente } = modulo as { default: ComponentType }
      if (activo) setEjemplo(() => Componente)
    })
    return () => {
      activo = false
    }
  }, [elegido, ejemplos])

  return (
    <>
      <details open={!elegido}>
        <summary>{titulo}</summary>
        <ul>
          {Object.keys(ejemplos).map((ruta) => (
            <li key={ruta}>
              <a href={`#${ruta}`}>{ruta.replace('./', '')}</a>
            </li>
          ))}
        </ul>
      </details>
      <hr />
      <div id="ejemplo">{Ejemplo && <Ejemplo />}</div>
    </>
  )
}
