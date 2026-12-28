// Capítulo 6 · Pasar funciones como props (callbacks) › Propagación de eventos y stopPropagation
function TarjetaClickable() {
  function handleTarjetaClick() {
    console.log('clic en la tarjeta')
  }

  function handleBotonClick() {
    console.log('clic en el botón')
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
