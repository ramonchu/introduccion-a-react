// Añadido: índice de los ejemplos del capítulo. No sale en el libro.
import { Indice } from '../../comun/Indice'

const ejemplos = import.meta.glob(['./[0-9]*.tsx', './[0-9]*/App.tsx'])

export default function App() {
  return <Indice titulo="Capítulo 9. Contexto y useReducer" ejemplos={ejemplos} />
}
