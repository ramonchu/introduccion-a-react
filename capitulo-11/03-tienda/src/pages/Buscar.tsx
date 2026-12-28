// Capítulo 11 · Query strings › El hook useSearchParams
// src/pages/Buscar.tsx
import { useSearchParams } from 'react-router'

export default function Buscar() {
  const [searchParams, setSearchParams] =
    useSearchParams()

  const q = searchParams.get('q') ?? ''

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.elements.namedItem(
      'q'
    ) as HTMLInputElement
    setSearchParams({ q: input.value })
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          // key: si q cambia (atrás, adelante), el campo se rehace
          key={q}
          name="q"
          defaultValue={q}
          placeholder="Buscar..."
        />
        <button type="submit">Buscar</button>
      </form>
      {q && <p>Resultados para: {q}</p>}
    </div>
  )
}
