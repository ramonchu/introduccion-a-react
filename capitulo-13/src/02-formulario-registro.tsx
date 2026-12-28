// Capítulo 13 · Inputs controlados › Formulario de registro
import { useState } from 'react'

type Registro = {
  nombre: string
  email: string
  password: string
}

function FormularioRegistro() {
  const [form, setForm] = useState<Registro>({
    nombre: '',
    email: '',
    password: '',
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    console.log('Datos del formulario:', form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nombre
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
        />
      </label>
      <label>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </label>
      <label>
        Contraseña
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Registrarse</button>
    </form>
  )
}

export default FormularioRegistro
