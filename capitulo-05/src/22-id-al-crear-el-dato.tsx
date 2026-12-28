// Capítulo 5 · Errores frecuentes y cómo evitarlos › Usar el índice del array como key
const textos = ['uno', 'dos', 'tres']

const items = textos.map((texto) => ({
  id: crypto.randomUUID(),
  texto,
}))

// Añadido: uso de los datos
export default function Lista() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.texto}</li>
      ))}
    </ul>
  )
}
