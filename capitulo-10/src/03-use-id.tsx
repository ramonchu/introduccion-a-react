// Capítulo 10 · useId: identificadores únicos para accesibilidad
import { useId } from 'react'

function CampoTexto({
  etiqueta,
  tipo = 'text',
}: {
  etiqueta: string
  tipo?: string
}) {
  const id = useId()

  return (
    <div>
      <label htmlFor={id}>{etiqueta}</label>
      <input id={id} type={tipo} />
    </div>
  )
}
// Añadido: aquí empieza el segundo bloque del apartado
function Formulario() {
  return (
    <form>
      <CampoTexto etiqueta="Nombre" />
      <CampoTexto etiqueta="Correo" tipo="email" />
      <CampoTexto etiqueta="Contraseña" tipo="password" />
    </form>
  )
}

export default Formulario // Añadido
