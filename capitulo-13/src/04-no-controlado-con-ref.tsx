// Capítulo 13 · Inputs no controlados con useRef
import { useRef } from 'react'

function Buscador() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit(
    e: React.SubmitEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    const termino = inputRef.current?.value ?? ''
    console.log('Buscando:', termino)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="search"
        ref={inputRef}
        placeholder="Buscar..."
      />
      <button type="submit">Buscar</button>
    </form>
  )
}

export default Buscador
