// Capítulo 7 · Inicialización diferida del estado › Ejemplo con localStorage
import { useState } from 'react' // Añadido

function PerfilUsuario() {
  const [nombre, setNombre] = useState(
    () => localStorage.getItem('nombre') ?? ''
  )

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setNombre(e.target.value)
    localStorage.setItem('nombre', e.target.value)
  }

  return (
    <div>
      <input
        value={nombre}
        onChange={handleChange}
        placeholder="Tu nombre"
      />
      <p>Hola, {nombre || 'desconocido'}</p>
    </div>
  )
}

export default PerfilUsuario // Añadido
