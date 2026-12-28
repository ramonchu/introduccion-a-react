// Capítulo 13 · Accesibilidad en formularios › aria-describedby
import { useForm } from 'react-hook-form' // Añadido
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const esquema = z.object({ email: z.email('Introduce un email válido') })

// Añadido: componente que da contexto a los dos fragmentos
export default function Ejemplo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string }>({ resolver: zodResolver(esquema) })

  return (
    <form onSubmit={handleSubmit(console.log)} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        aria-invalid={!!errors.email}
        aria-describedby={
          errors.email ? 'error-email' : undefined
        }
        {...register('email')}
      />
      {errors.email && (
        <span id="error-email" className="error">
          {errors.email.message}
        </span>
      )}
      {/* Añadido: aquí empieza el fragmento del apartado «role="alert"» */}
      {Object.keys(errors).length > 0 && (
        <div role="alert" className="error-summary">
          Hay errores en el formulario.
          Revisa los campos marcados.
        </div>
      )}
      <button type="submit">Enviar</button> {/* Añadido */}
    </form>
  )
}
