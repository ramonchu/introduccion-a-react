// Capítulo 7 · Estado con objetos
import { useState } from 'react' // Añadido

interface DatosFormulario {
  nombre: string
  email: string
}

function Formulario() {
  const [datos, setDatos] = useState<DatosFormulario>({
    nombre: '',
    email: '',
  })

  function actualizarNombre(valor: string) {
    setDatos({ ...datos, nombre: valor })
  }

  function actualizarEmail(valor: string) {
    setDatos({ ...datos, email: valor })
  }

  return (
    <form>
      <input
        value={datos.nombre}
        onChange={e => actualizarNombre(e.target.value)}
        placeholder="Nombre"
      />
      <input
        value={datos.email}
        onChange={e => actualizarEmail(e.target.value)}
        placeholder="Email"
      />
      <p>{datos.nombre} — {datos.email}</p>
    </form>
  )
}

export default Formulario // Añadido
