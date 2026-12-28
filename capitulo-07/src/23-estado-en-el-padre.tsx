// Capítulo 7 · Errores frecuentes con el estado › Estado inicial que depende de props
import { useState } from 'react' // Añadido

type Props = {
  count: number
  onChange: (n: number) => void
}
// El padre controla el estado, el hijo solo lee
function Contador({ count, onChange }: Props) {
  return <button onClick={() => onChange(count + 1)}>{count}</button>
}

// Añadido: uso del componente
export default function Ejemplo() {
  const [count, setCount] = useState(0)
  return <Contador count={count} onChange={setCount} />
}
