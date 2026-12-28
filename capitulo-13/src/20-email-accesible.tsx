// Capítulo 13 · Accesibilidad en formularios › Ejemplo completo: campo de email accesible
import { useForm } from 'react-hook-form'

type FormEmail = { email: string }

function CampoEmailAccesible() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormEmail>({ mode: 'onBlur' })

  function onSubmit(data: FormEmail) {
    console.log('Email válido:', data.email)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* noValidate desactiva la validación nativa
          del navegador para usar la de react-hook-form */}

      <div>
        <label htmlFor="email">
          Correo electrónico
        </label>

        <input
          id="email"
          type="email"
          // Indica al lector de pantalla si hay error
          aria-invalid={!!errors.email}
          // Asocia el campo con su mensaje de error
          aria-describedby={
            errors.email ? 'error-email' : undefined
          }
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Introduce un email válido',
            },
          })}
        />

        {errors.email && (
          // El id coincide con aria-describedby
          <span
            id="error-email"
            className="error"
            // role="alert" lo anuncia al aparecer
            role="alert"
          >
            {errors.email.message}
          </span>
        )}
      </div>

      <button type="submit">Suscribirse</button>
    </form>
  )
}

export default CampoEmailAccesible
