// Capítulo 6 · Manejo de eventos › Más tipos de eventos
function CampoEmail() {
  function handleBlur(evento: React.FocusEvent<HTMLInputElement>) {
    const valor = evento.target.value
    if (!valor.includes('@')) {
      console.log('Email no válido')
    }
  }

  return (
    <div>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="text"
        placeholder="nombre@ejemplo.com"
        onBlur={handleBlur}
      />
    </div>
  )
}

export default CampoEmail // Añadido
