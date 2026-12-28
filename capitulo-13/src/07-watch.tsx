// Capítulo 13 · react-hook-form › La función watch
import { useForm } from 'react-hook-form'

type Registro = {
  nombre: string
  email: string
  password: string
  confirmPassword: string
}

function FormularioConConfirmacion() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Registro>({ mode: 'onBlur' })

  // watch devuelve el valor actual del campo
  const passwordActual = watch('password')

  function onSubmit(data: Registro) {
    console.log('Registro completado:', data)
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
              message: 'Mínimo 8 caracteres',
            },
          })}
        />
        {errors.password && (
          <span className="error">
            {errors.password.message}
          </span>
        )}
      </label>

      <label>
        Confirmar contraseña
        <input
          type="password"
          {...register('confirmPassword', {
            required: 'Confirma tu contraseña',
            validate: (valor) =>
              valor === passwordActual ||
              'Las contraseñas no coinciden',
          })}
        />
        {errors.confirmPassword && (
          <span className="error">
            {errors.confirmPassword.message}
          </span>
        )}
      </label>

      <button type="submit">Registrarse</button>
    </form>
  )
}

export default FormularioConConfirmacion
