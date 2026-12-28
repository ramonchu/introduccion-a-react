// Capítulo 6 · Props: datos de entrada › Props de distintos tipos
type ArticuloProps = {
  titulo: string
  precio: number
  disponible: boolean
  etiquetas: string[]
}

function Articulo({
  titulo,
  precio,
  disponible,
  etiquetas,
}: ArticuloProps) {
  return (
    <div>
      <h3>{titulo}</h3>
      <p>{precio} €</p>
      <p>{disponible ? "En stock" : "Agotado"}</p>
      <ul>
        {etiquetas.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    </div>
  )
}

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  return (
    <Articulo
      titulo="Teclado mecánico"
      precio={89.99}
      disponible={true}
      etiquetas={["periférico", "oficina", "gaming"]}
    />
  )
} // Añadido
