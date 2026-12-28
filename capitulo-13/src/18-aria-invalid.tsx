// Capítulo 13 · Accesibilidad en formularios › aria-invalid
import { useForm } from 'react-hook-form' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ email: string }>()

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        aria-invalid={!!errors.email}
        {...register('email')}
      />
      <button type="submit">Enviar</button> {/* Añadido */}
    </form>
  )
}
