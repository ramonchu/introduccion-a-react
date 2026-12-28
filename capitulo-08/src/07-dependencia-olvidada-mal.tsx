// Capítulo 8 · Dependencias correctas
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento
export default function Ejemplo() {
  const [pagina, setPagina] = useState(1)

  // MAL: 'pagina' no está en las dependencias
  useEffect(() => {
    fetch(
      `/api/posts?page=${pagina}`
    ).then(/* ... */)
  }, []) // <-- falta pagina aquí

  // Añadido: mira la pestaña Red, no hay petición al cambiar de página
  return <button onClick={() => setPagina(pagina + 1)}>Página {pagina}</button>
}
