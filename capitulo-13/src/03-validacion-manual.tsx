// Capítulo 13 · Validación manual
import { useState } from 'react'

type Registro = {
  nombre: string
  email: string
  password: string
}

type Errores = Partial<Record<keyof Registro, string>>

function FormularioConValidacion() {
  const [form, setForm] = useState<Registro>({
    nombre: '',
    email: '',
    password: '',
  })
  const [errores, setErrores] = useState<Errores>({})

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validar(): Errores {
    const errs: Errores = {}

    if (!form.nombre.trim()) {
      errs.nombre = 'El nombre es obligatorio'
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!regexEmail.test(form.email)) {
      errs.email = 'Introduce un email válido'
    }

    if (form.password.length < 8) {
      errs.password =
        'La contraseña debe tener al menos 8 caracteres'
    }

    return errs
  }

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    const errs = validar()
    if (Object.keys(errs).length > 0) {
      setErrores(errs)
      return
    }
    setErrores({})
    console.log('Enviando:', form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Nombre
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
        />
        {errores.nombre && (
          <span className="error">{errores.nombre}</span>
        )}
      </label>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errores.email && (
          <span className="error">{errores.email}</span>
        )}
      </label>

      <label>
        Contraseña
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        {errores.password && (
          <span className="error">
            {errores.password}
          </span>
        )}
      </label>

      <button type="submit">Registrarse</button>
    </form>
  )
}

export default FormularioConValidacion
