// Capítulo 5 · Errores frecuentes y cómo evitarlos › Sentencias dentro de JSX
function Lista() {
  const items = ['uno', 'dos', 'tres']
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista // Añadido
