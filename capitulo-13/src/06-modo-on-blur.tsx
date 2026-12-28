// Capítulo 13 · react-hook-form › Formulario de registro con react-hook-form
import { useForm } from 'react-hook-form'

type Registro = {
  nombre: string
  email: string
  password: string
}

function FormularioRegistro() {
  // Añadido: la línea del apartado «Validación en tiempo real con watch y mode»
  const { register, handleSubmit, formState: { errors } } =
    useForm<Registro>({ mode: 'onBlur' })

  // Añadido: el resto, igual que en el formulario anterior
  function onSubmit(data: Registro) {
    console.log('Datos válidos:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Nombre
        <input
          type="text"
          {...register('nombre', {
            required: 'El nombre es obligatorio',
          })}
        />
        {errors.nombre && (
          <span className="error">
            {errors.nombre.message}
          </span>
        )}
      </label>

      <label>
        Email
        <input
          type="email"
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Introduce un email válido',
            },
          })}
        />
        {errors.email && (
          <span className="error">
            {errors.email.message}
          </span>
        )}
      </label>

      <label>
        Contraseña
        <input
          type="password"
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: {
              value: 8,
              message:
                'Mínimo 8 caracteres',
            },
          })}
        />
        {errors.password && (
          <span className="error">
            {errors.password.message}
          </span>
        )}
      </label>

      <button type="submit">Registrarse</button>
    </form>
  )
}

export default FormularioRegistro
