// Capítulo 6 · Pasar funciones como props (callbacks) › El patrón de componente controlado vs no controlado
import { Contador } from './Contador' // Añadido
import { useState } from 'react'

function App() {
  // El padre controla el valor (con useState, que verás pronto)
  const [cuenta, setCuenta] = useState(0)
  return <Contador valor={cuenta} onCambio={setCuenta} />
}

// Añadido: el uso no controlado y los dos juntos
export default function Ejemplo() {
  return (
    <>
      <App />
      <Contador />
    </>
  )
} // Añadido
