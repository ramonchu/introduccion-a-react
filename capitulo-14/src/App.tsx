// Añadido: índice de los ejemplos del capítulo. No sale en el libro.
import { Indice } from '../../comun/Indice'

const ejemplos = import.meta.glob(['./[0-9]*.tsx', './components/*.tsx'])

export default function App() {
  return <Indice titulo="Capítulo 14. Peticiones HTTP: Axios y TanStack Query" ejemplos={ejemplos} />
}
