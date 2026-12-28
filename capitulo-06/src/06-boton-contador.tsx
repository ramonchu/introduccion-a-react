// Capítulo 6 · Manejo de eventos › Eventos de clic
function BotonContador() {
  function handleClick(evento: React.MouseEvent<HTMLButtonElement>) {
    console.log("Botón pulsado", evento.currentTarget)
  }

  return <button onClick={handleClick}>Pulsa aquí</button>
}

export default BotonContador // Añadido
