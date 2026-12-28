// Capítulo 6 · Manejo de eventos › Más tipos de eventos
function BotonDestacado() {
  function handleEnter() {
    console.log('cursor dentro')
  }

  function handleLeave() {
    console.log('cursor fuera')
  }

  return (
    <button
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      Pasa el cursor
    </button>
  )
}

export default BotonDestacado // Añadido
