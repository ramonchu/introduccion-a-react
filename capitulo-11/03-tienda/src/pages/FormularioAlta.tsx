// Capítulo 11 · Pasar estado entre rutas con location.state › Enviar el state con navigate
// src/pages/FormularioAlta.tsx
import { useNavigate } from 'react-router'
import { useState } from 'react'

export default function FormularioAlta() {
  const navigate = useNavigate()
  const [nombre, setNombre] = useState('')

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    // Aquí llamarías a la API para crear la cuenta...
    navigate('/confirmacion', {
      state: { nombre },
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Tu nombre
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </label>
      <button type="submit">Crear cuenta</button>
    </form>
  )
}
