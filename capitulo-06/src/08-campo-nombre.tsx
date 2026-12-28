// Capítulo 6 · Manejo de eventos › Eventos de teclado e inputs
function CampoNombre() {
  function handleChange(
    evento: React.ChangeEvent<HTMLInputElement>
  ) {
    console.log("Valor:", evento.target.value)
  }

  return (
    <input
      type="text"
      placeholder="Tu nombre"
      onChange={handleChange}
    />
  )
}

export default CampoNombre // Añadido
