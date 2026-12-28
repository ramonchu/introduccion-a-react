// Capítulo 7 · useState: el hook de estado › Reglas de los hooks
import { useState } from 'react' // Añadido

// MAL: hook dentro de un condicional
function Formulario({ mostrar }: { mostrar: boolean }) {
  if (mostrar) {
    const [nombre, setNombre] = useState('') // Error
    return <input value={nombre} onChange={e => setNombre(e.target.value)} />
  }
  return null
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <Formulario mostrar={true} />
}
