// Capítulo 6 · Props opcionales y valores por defecto
type TarjetaProps = {
  titulo: string
  descripcion: string
  destacada?: boolean
}
// Añadido: aquí empieza el segundo bloque del apartado
function Tarjeta({
  titulo,
  descripcion,
  destacada = false,
}: TarjetaProps) {
  return (
    <div className={destacada ? "destacada" : ""}>
      <h2>{titulo}</h2>
      <p>{descripcion}</p>
    </div>
  )
}

// Añadido: cada uso, en una constante para mostrarlos juntos
// Sin la prop opcional — usará false
const sinLaProp = ( // Añadido
  <Tarjeta
    titulo="Vue"
    descripcion="Otro framework popular"
  />
) // Añadido

// Con la prop opcional — usará true
const conLaProp = ( // Añadido
  <Tarjeta
    titulo="React"
    descripcion="El más usado"
    destacada={true}
  />
) // Añadido

// Atajo: booleanas a true se pueden abreviar
const abreviada = ( // Añadido
  <Tarjeta
    titulo="React"
    descripcion="El más usado"
    destacada
  />
) // Añadido

export default function Ejemplo() {
  return (
    <>
      {sinLaProp}
      {conLaProp}
      {abreviada}
    </>
  )
}
