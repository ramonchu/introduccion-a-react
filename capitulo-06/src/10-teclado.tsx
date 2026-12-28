// Capítulo 6 · Manejo de eventos › Más tipos de eventos
function CampoBusqueda() {
  function handleKeyDown(evento: React.KeyboardEvent<HTMLInputElement>) {
    if (evento.key === 'Enter') {
      console.log('Buscar:', evento.currentTarget.value)
    }
  }

  return (
    <input
      type="search"
      placeholder="Buscar..."
      onKeyDown={handleKeyDown}
    />
  )
}

export default CampoBusqueda // Añadido
