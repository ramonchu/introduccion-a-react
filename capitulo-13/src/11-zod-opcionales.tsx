// Capítulo 13 · Validación con Zod › optional y nullable: campos no obligatorios
import { z } from 'zod' // Añadido

const esquemaPerfil = z.object({
  nombre: z.string().min(1, 'Nombre obligatorio'),
  email: z.email('Email inválido'),
  // El teléfono puede no existir
  telefono: z
    .string()
    .regex(/^\+?[0-9]{9,15}$/, 'Teléfono inválido')
    .optional(),
  // La bio puede ser null si el usuario la borró
  bio: z.string().max(500).nullable(),
  // Un campo completamente opcional y anulable
  sitioWeb: z
    .url({ protocol: /^https?$/, error: 'URL inválida' })
    .nullish().or(z.literal('')),
})

// Añadido: enseña lo que devuelve el esquema con unos datos de ejemplo
export default function Ejemplo() {
  const resultado = esquemaPerfil.safeParse({
    nombre: 'Ana',
    email: 'ana@mail.com',
    bio: null,
    sitioWeb: '',
  })
  return (
    <pre>
      {JSON.stringify(resultado.success ? resultado.data : resultado.error.issues, null, 2)}
    </pre>
  )
}
