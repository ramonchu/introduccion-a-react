// Capítulo 11 · El hook useNavigate
// src/components/FormularioContacto.tsx
import { useNavigate } from 'react-router'

export default function FormularioContacto() {
  const navigate = useNavigate()

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    // Aquí enviarías los datos a la API...
    navigate('/gracias')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nombre
        <input type="text" name="nombre" />
      </label>
      <label>
        Mensaje
        <textarea name="mensaje" />
      </label>
      <button type="submit">Enviar</button>
    </form>
  )
}
