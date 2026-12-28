// Capítulo 7 · Estado con objetos › Formulario con un único manejador
import { useState } from 'react' // Añadido

function Formulario() {
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  return (
    <form>
      <input
        name="nombre"
        value={datos.nombre}
        onChange={handleChange}
      />
      <input
        name="email"
        value={datos.email}
        onChange={handleChange}
      />
    </form>
  )
}

export default Formulario // Añadido
