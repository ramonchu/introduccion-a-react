// Capítulo 5 · JSX: HTML dentro de JavaScript
import { jsx } from 'react/jsx-runtime' // Añadido

function ConJsx() { // Añadido
  return <h1>Hola, mundo</h1>
} // Añadido

function SinJsx() { // Añadido
  return jsx('h1', { children: 'Hola, mundo' })
} // Añadido

// Añadido: las dos formas pintan lo mismo
export default function Ejemplo() {
  return (
    <>
      <ConJsx />
      <SinJsx />
    </>
  )
}
