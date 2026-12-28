// Capítulo 6 · Manejo de eventos › Eventos de formulario
function Formulario() {
  function handleSubmit(
    evento: React.SubmitEvent<HTMLFormElement>
  ) {
    evento.preventDefault()
    console.log("Formulario enviado")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="nombre" />
      <button type="submit">Enviar</button>
    </form>
  )
}

export default Formulario // Añadido
