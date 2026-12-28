// Capítulo 13 · Validación con Zod › Esquema completo de perfil de usuario
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const esquemaPerfil = z
  .object({
    nombre: z
      .string()
      .trim()
      .min(1, 'El nombre es obligatorio'),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email('Email inválido')),
    password: z
      .string()
      .min(8, 'Mínimo 8 caracteres')
      .optional()
      .or(z.literal('')), // acepta también vacío
    confirmPassword: z
      .string()
      .optional()
      .or(z.literal('')),
    bio: z
      .string()
      .max(500, 'Máximo 500 caracteres')
      .optional(),
    sitioWeb: z
      .url({
        protocol: /^https?$/,
        error: 'Introduce una URL válida',
      })
      .optional().or(z.literal('')),
  })
  .refine(
    (datos) => {
      // Si el usuario escribió algo en password,
      // confirmPassword debe coincidir
      if (datos.password && datos.password.length > 0) {
        return datos.password === datos.confirmPassword
      }
      return true
    },
    {
      message: 'Las contraseñas no coinciden',
      path: ['confirmPassword'],
    }
  )

type Perfil = z.infer<typeof esquemaPerfil>

function FormularioPerfil() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Perfil>({
    resolver: zodResolver(esquemaPerfil),
    defaultValues: {
      nombre: '',
      email: '',
      password: '',
      confirmPassword: '',
      bio: '',
      sitioWeb: '',
    },
  })

  function onSubmit(data: Perfil) {
    console.log('Perfil actualizado:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label>
        Nombre *
        <input type="text" {...register('nombre')} />
        {errors.nombre && (
          <span className="error">
            {errors.nombre.message}
          </span>
        )}
      </label>

      <label>
        Email *
        <input type="email" {...register('email')} />
        {errors.email && (
          <span className="error">
            {errors.email.message}
          </span>
        )}
      </label>

      <label>
        Nueva contraseña (opcional)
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

      <label>
        Confirmar contraseña
        <input
          type="password"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <span className="error">
            {errors.confirmPassword.message}
          </span>
        )}
      </label>

      <label>
        Biografía (opcional)
        <textarea {...register('bio')} rows={4} />
        {errors.bio && (
          <span className="error">
            {errors.bio.message}
          </span>
        )}
      </label>

      <label>
        Sitio web (opcional)
        <input
          type="url"
          {...register('sitioWeb')}
        />
        {errors.sitioWeb && (
          <span className="error">
            {errors.sitioWeb.message}
          </span>
        )}
      </label>

      <button type="submit">Guardar perfil</button>
    </form>
  )
}

export default FormularioPerfil
