// Capítulo 7 · Estado con arrays › Ejemplo completo: lista de tareas
import { useState, useRef } from 'react'

interface Tarea {
  id: number
  texto: string
  hecha: boolean
}

function ListaTareas() {
  const [tareas, setTareas] = useState<Tarea[]>([])
  const [input, setInput] = useState('')
  // useRef persiste entre renders sin provocar uno nuevo
  const siguienteId = useRef(1)

  function añadir() {
    if (!input.trim()) return
    setTareas([
      ...tareas,
      { id: siguienteId.current++, texto: input, hecha: false },
    ])
    setInput('')
  }

  function marcarHecha(id: number) {
    setTareas(
      tareas.map(t =>
        t.id === id ? { ...t, hecha: !t.hecha } : t
      )
    )
  }

  function eliminar(id: number) {
    setTareas(tareas.filter(t => t.id !== id))
  }

  return (
    <div>
      <div>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button onClick={añadir}>Añadir</button>
      </div>
      <ul>
        {tareas.map(tarea => (
          <li key={tarea.id}>
            <span
              style={{
                textDecoration: tarea.hecha
                  ? 'line-through'
                  : 'none',
              }}
            >
              {tarea.texto}
            </span>
            <button onClick={() => marcarHecha(tarea.id)}>
              {tarea.hecha ? 'Deshacer' : 'Hecha'}
            </button>
            <button onClick={() => eliminar(tarea.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaTareas // Añadido
