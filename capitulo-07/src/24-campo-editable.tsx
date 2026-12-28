// Capítulo 7 · Errores frecuentes con el estado › Estado inicial que depende de props
import { useState } from 'react' // Añadido

type Props = {
  nombreInicial: string // el sufijo "Inicial" comunica la intención
}

function CampoEditable({ nombreInicial }: Props) {
  const [nombre, setNombre] = useState(nombreInicial)
  // A partir de aquí, el componente gestiona su propio estado
  return (
    <input
      value={nombre}
      onChange={e => setNombre(e.target.value)}
    />
  )
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <CampoEditable nombreInicial="Ana" />
}
