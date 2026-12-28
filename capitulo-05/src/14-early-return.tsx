// Capítulo 5 · Renderizado condicional › Con early return
function Alerta() {
  const hayError = false
  const mensaje = 'Error de red'

  if (!hayError) {
    return null
  }

  return (
    <div className="alerta-error">
      <strong>Error:</strong> {mensaje}
    </div>
  )
}

export default Alerta // Añadido
