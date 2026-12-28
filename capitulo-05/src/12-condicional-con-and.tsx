// Capítulo 5 · Renderizado condicional › Con el operador &&
function Alerta() {
  const hayError = true
  const mensaje = 'No se pudo guardar el archivo'

  return (
    <div>
      <h2>Panel de estado</h2>
      {hayError && (
        <p className="error">{mensaje}</p>
      )}
    </div>
  )
}

export default Alerta // Añadido
