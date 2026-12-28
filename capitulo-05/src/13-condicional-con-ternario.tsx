// Capítulo 5 · Renderizado condicional › Con el operador ternario
function EstadoConexion() {
  const conectado = false

  return (
    <p>
      {conectado
        ? 'Conectado al servidor'
        : 'Sin conexión'}
    </p>
  )
}

// Añadido: componente que da contexto al segundo fragmento del apartado
export default function Ejemplo() {
  const conectado = true
  return (
    <>
      <EstadoConexion />
      {conectado ? <p>Conectado</p> : null}
    </>
  )
} // Añadido
