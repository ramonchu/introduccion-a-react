// Capítulo 13 · Validación con Zod › Conectar Zod con react-hook-form
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const esquemaRegistro = z.object({
  nombre: z
    .string()
    .min(1, 'El nombre es obligatorio'),
  email: z.email('Introduce un email válido'),
  password: z
    .string()
    .min(8, 'Mínimo 8 caracteres'),
})

type Registro = z.infer<typeof esquemaRegistro>

function FormularioRegistro() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Registro>({
    resolver: zodResolver(esquemaRegistro),
  })

  function onSubmit(data: Registro) {
    console.log('Datos válidos:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Nombre
        <input
          type="text"
          {...register('nombre')}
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
          {...register('email')}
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
          {...register('password')}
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
