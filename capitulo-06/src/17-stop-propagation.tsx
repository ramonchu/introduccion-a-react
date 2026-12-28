// Capítulo 6 · Pasar funciones como props (callbacks) › Propagación de eventos y stopPropagation
function TarjetaClickable() {
  function handleTarjetaClick() {
    console.log('clic en la tarjeta')
  }

  function handleBotonClick(evento: React.MouseEvent<HTMLButtonElement>) {
    evento.stopPropagation()
    console.log('clic en el botón — la tarjeta no se enterará')
  }

  return (
    <div
      onClick={handleTarjetaClick}
      style={{ padding: 16, border: '1px solid #ccc' }}
    >
      <p>Contenido de la tarjeta</p>
      <button onClick={handleBotonClick}>Acción</button>
    </div>
  )
}

export default TarjetaClickable // Añadido
