// Capítulo 7 · Errores frecuentes con el estado › Estado inicial que depende de props
import { useState } from 'react' // Añadido

// MAL: estado inicial que "copia" una prop
type Props = {
  valorInicial: number
}

function Contador({ valorInicial }: Props) {
  const [count, setCount] = useState(valorInicial)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}

// Añadido: el padre cambia la prop y el hijo no se entera
export default function Ejemplo() {
  const [inicial, setInicial] = useState(0)
  return (
    <>
      <button onClick={() => setInicial(inicial + 10)}>Prop: {inicial}</button>
      <Contador valorInicial={inicial} />
    </>
  )
}
