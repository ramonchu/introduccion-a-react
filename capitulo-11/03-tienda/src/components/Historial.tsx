// Capítulo 11 · El hook useNavigate › Navegar hacia atrás
import { useNavigate } from 'react-router' // Añadido

// Añadido: cada llamada del fragmento, en su botón
export default function Historial() {
  const navigate = useNavigate()

  function atras() { // Añadido
    // Equivale a pulsar el botón "atrás"
    navigate(-1)
  } // Añadido

  function dosAtras() {
    // Dos pasos hacia atrás
    navigate(-2)
  } // Añadido

  function adelante() {
    // Un paso hacia adelante
    navigate(1)
  } // Añadido

  return (
    <p>
      <button onClick={dosAtras}>-2</button>
      <button onClick={atras}>-1</button>
      <button onClick={adelante}>+1</button>
    </p>
  )
}
