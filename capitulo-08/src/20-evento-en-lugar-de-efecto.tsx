// Capítulo 8 · useEffect vs. manejo de eventos
import { useState } from 'react' // Añadido

// BIEN: reaccionar a un clic
function Formulario() {
  const [nombre, setNombre] = useState('')

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    // Aquí haces el fetch, guardas datos, etc.
    fetch('/api/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre }),
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={nombre}
        onChange={(e) =>
          setNombre(e.target.value)
        }
      />
      <button type="submit">Guardar</button>
    </form>
  )
}

export default Formulario // Añadido
