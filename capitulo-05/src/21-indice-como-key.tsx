// Capítulo 5 · Errores frecuentes y cómo evitarlos › Usar el índice del array como key
// Añadido: componente que da contexto al fragmento.
// Es el ejemplo de lo que hay que evitar.
export default function ListaConIndice() {
  const items = ['uno', 'dos', 'tres']
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
} // Añadido
