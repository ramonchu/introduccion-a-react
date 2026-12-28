// Capítulo 13 · Validación con Zod › refine: validaciones cruzadas
import { z } from 'zod'

const esquemaConConfirmacion = z
  .object({
    email: z.email('Introduce un email válido'),
    password: z
      .string()
      .min(8, 'Mínimo 8 caracteres'),
    confirmPassword: z
      .string()
      .min(1, 'Confirma tu contraseña'),
  })
  .refine(
    (datos) => datos.password === datos.confirmPassword,
    {
      // El mensaje de error
      message: 'Las contraseñas no coinciden',
      // El campo donde aparece el error
      path: ['confirmPassword'],
    }
  )

type RegistroConConfirmacion = z.infer<
  typeof esquemaConConfirmacion
>

// Añadido: el tipo, disponible para quien use el esquema
export type { RegistroConConfirmacion }
// Añadido: enseña lo que devuelve el esquema con unos datos de ejemplo
export default function Ejemplo() {
  const resultado = esquemaConConfirmacion.safeParse({
    email: 'ana@mail.com',
    password: '12345678',
    confirmPassword: '87654321',
  })
  return (
    <pre>
      {JSON.stringify(resultado.success ? resultado.data : resultado.error.issues, null, 2)}
    </pre>
  )
}
