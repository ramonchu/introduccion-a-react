// Capítulo 5 · Errores frecuentes y cómo evitarlos › Sentencias dentro de JSX
function Lista({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Panel({ textos }: { textos: string[] }) {
  const elementos = textos.filter((texto) => texto !== '')
  const contenido = elementos.length > 0
    ? <Lista items={elementos} />
    : <p>No hay elementos</p>

  return <div>{contenido}</div>
}

// Añadido: uso del componente
export default function Ejemplo() {
  return (
    <>
      <Panel textos={['uno', '', 'dos']} />
      <Panel textos={[]} />
    </>
  )
}
