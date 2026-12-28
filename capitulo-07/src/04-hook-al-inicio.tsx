// Capítulo 7 · useState: el hook de estado › Reglas de los hooks
import { useState } from 'react' // Añadido

// BIEN: hook siempre al inicio
function Formulario({ mostrar }: { mostrar: boolean }) {
  const [nombre, setNombre] = useState('')

  if (!mostrar) return null

  return <input value={nombre} onChange={e => setNombre(e.target.value)} />
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <Formulario mostrar={true} />
}
