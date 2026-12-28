// Capítulo 7 · Errores frecuentes con el estado › Mutar el estado directamente
import { useState } from 'react' // Añadido

// Añadido: componentes que dan contexto a los fragmentos
function Mal() {
  const [tareas, setTareas] = useState<string[]>([])
  const [datos, setDatos] = useState({ nombre: '' })

  // MAL: mutación directa — React no renderiza
  function añadir(tarea: string) {
    tareas.push(tarea) // mutas el array existente
    setTareas(tareas)  // pasas la misma referencia
  }

  function cambiarNombre() { // Añadido
    // MAL: mutación de objeto
    datos.nombre = 'Ana'  // mutas el objeto original
    setDatos(datos)       // pasas la misma referencia:
                          // React la compara con la anterior,
                          // son idénticas y no re-renderiza
  } // Añadido

  return (
    <button onClick={() => { añadir('Tarea'); cambiarNombre() }}>
      Mutar: {tareas.length} tareas, nombre «{datos.nombre}»
    </button>
  )
}

function Bien() {
  const [tareas, setTareas] = useState<string[]>([])
  const [datos, setDatos] = useState({ nombre: '' })

  function añadir(tarea: string) {
    // BIEN: nuevo array
    setTareas([...tareas, tarea])

    // BIEN: nuevo objeto
    setDatos({ ...datos, nombre: 'Ana' })
  } // Añadido

  return (
    <button onClick={() => añadir('Tarea')}>
      Copiar: {tareas.length} tareas, nombre «{datos.nombre}»
    </button>
  )
}

export default function Ejemplo() {
  return (
    <>
      <Mal />
      <Bien />
    </>
  )
}
