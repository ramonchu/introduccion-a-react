// Capítulo 6 · Manejo de eventos › Más tipos de eventos
import { useState } from 'react'

function CampoNombreValidado() {
  const [errorVisible, setErrorVisible] = useState(false)

  function handleBlur(evento: React.FocusEvent<HTMLInputElement>) {
    const vacio = evento.target.value.trim() === ''
    setErrorVisible(vacio)
  }

  return (
    <div>
      <label htmlFor="nombre">Nombre</label>
      <input
        id="nombre"
        type="text"
        placeholder="Tu nombre completo"
        onBlur={handleBlur}
      />
      {errorVisible && (
        <span style={{ color: 'red', fontSize: '0.875rem' }}>
          El nombre es obligatorio
        </span>
      )}
    </div>
  )
}

export default CampoNombreValidado // Añadido
