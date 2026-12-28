// Capítulo 5 · Errores frecuentes y cómo evitarlos › Sentencias dentro de JSX
function Lista() {
  const mostrar = true
  return (
    <ul>
      {mostrar && <li>Elemento</li>}
    </ul>
  )
}

export default Lista // Añadido
