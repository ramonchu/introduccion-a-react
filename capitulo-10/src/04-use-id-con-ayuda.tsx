// Capítulo 10 · useId: identificadores únicos para accesibilidad
import { useId } from 'react' // Añadido

function CampoConAyuda({
  etiqueta,
  textoAyuda,
}: {
  etiqueta: string
  textoAyuda: string
}) {
  const id = useId()
  const idAyuda = `${id}-ayuda`

  return (
    <div>
      <label htmlFor={id}>{etiqueta}</label>
      <input
        id={id}
        type="text"
        aria-describedby={idAyuda}
      />
      <p id={idAyuda}>{textoAyuda}</p>
    </div>
  )
}

// Añadido: uso del componente
export default function Ejemplo() {
  return <CampoConAyuda etiqueta="Usuario" textoAyuda="Sin espacios" />
}
