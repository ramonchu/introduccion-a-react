// Capítulo 10 · Hooks personalizados › Ejemplo 4: useWindowSize
import useDebounce from './useDebounce' // Añadido
import useWindowSize from './useWindowSize'

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const { ancho } = useWindowSize()
  const anchoRetrasado = useDebounce(ancho, 150)

  return <p>{ancho} px, y con retraso {anchoRetrasado} px</p> // Añadido
}
