// Capítulo 8 · Dependencias correctas
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [pagina, setPagina] = useState(1)

  useEffect(() => {
    fetch(
      `/api/posts?page=${pagina}`
    ).then(/* ... */)
  }, [pagina]) // pagina está declarada

  // Añadido: mira la pestaña Red, hay una petición por página
  return <button onClick={() => setPagina(pagina + 1)}>Página {pagina}</button>
}
