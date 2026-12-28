// Capítulo 7 · Estado con arrays › Añadir un elemento
import { useState } from 'react' // Añadido

// Añadido: componente que da contexto a los tres fragmentos
export default function Ejemplo() {
  const [tareas, setTareas] = useState<string[]>([])

  function añadir(tarea: string) {
    setTareas([...tareas, tarea])
  }

  // Añadido: fragmento de «Eliminar un elemento»
  function eliminar(indice: number) {
    setTareas(tareas.filter((_, i) => i !== indice))
  }

  // Añadido: fragmento de «Modificar un elemento»
  function completar(indice: number) {
    setTareas(
      tareas.map((t, i) =>
        i === indice ? t + ' ✓' : t
      )
    )
  }

  // Añadido
  return (
    <>
      <button onClick={() => añadir('Tarea')}>Añadir</button>
      <ul>
        {tareas.map((t, i) => (
          <li key={i}>
            {t}
            <button onClick={() => completar(i)}>Completar</button>
            <button onClick={() => eliminar(i)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </>
  )
}
