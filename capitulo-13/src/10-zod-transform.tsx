// Capítulo 13 · Validación con Zod › transform: normalizar antes de validar
import { z } from 'zod' // Añadido

const esquemaContacto = z.object({
  nombre: z
    .string()
    // Primero recorta los espacios sobrantes
    .transform((val) => val.trim())
    // Luego valida que no esté vacío
    .pipe(z.string().min(1, 'El nombre es obligatorio')),
  email: z
    .string()
    // Atajos de Zod para lo mismo: recortar y pasar a minúsculas
    .trim()
    .toLowerCase()
    .pipe(z.email('Introduce un email válido')),
})

// Añadido: enseña lo que devuelve el esquema con unos datos de ejemplo
export default function Ejemplo() {
  const resultado = esquemaContacto.safeParse({
    nombre: '  Ana  ',
    email: ' ANA@mail.com ',
  })
  return (
    <pre>
      {JSON.stringify(resultado.success ? resultado.data : resultado.error.issues, null, 2)}
    </pre>
  )
}
