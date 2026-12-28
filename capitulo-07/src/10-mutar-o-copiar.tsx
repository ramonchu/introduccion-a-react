// Capítulo 7 · Estado con objetos
import { useState } from 'react' // Añadido

// Añadido: componente que da contexto al fragmento; cada mitad, en
// una función para poder compararlas
export default function Ejemplo() {
  const [datos, setDatos] = useState({ nombre: '', email: '' })

  function mal(valor: string) {
    // MAL: mutación directa
    datos.nombre = valor
    setDatos(datos) // React no detecta el cambio
  } // Añadido

  function bien(valor: string) { // Añadido
    // BIEN: objeto nuevo
    setDatos({ ...datos, nombre: valor })
  } // Añadido

  return (
    <>
      <p>{datos.nombre || 'sin nombre'}</p>
      <button onClick={() => mal('Mal')}>Mutar: no se ve</button>
      <button onClick={() => bien('Bien')}>Copiar: se ve</button>
    </>
  )
}
