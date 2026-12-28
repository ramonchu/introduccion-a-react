// Capítulo 7 · Errores frecuentes con el estado › Derivar estado innecesariamente
import { useState } from 'react' // Añadido

// Añadido: componentes que dan contexto a los fragmentos
function Mal() {
  // MAL: estado derivado redundante
  const [lista, setLista] = useState<string[]>([])
  const [total, setTotal] = useState(0)

  function añadir(item: string) {
    setLista([...lista, item])
    setTotal(total + 1) // hay que mantenerlos sincronizados manualmente
  }

  function eliminar(indice: number) {
    setLista(lista.filter((_, i) => i !== indice))
    setTotal(total - 1) // y aquí también
  }

  // Añadido
  return (
    <p>
      {total} elementos
      <button onClick={() => añadir('uno')}>Añadir</button>
      <button onClick={() => eliminar(0)} disabled={total === 0}>Quitar</button>
    </p>
  )
}

function Bien() {
  // BIEN: calcular durante el render
  const [lista, setLista] = useState<string[]>([])
  const total = lista.length // se recalcula en cada render, sin coste apreciable

  function añadir(item: string) {
    setLista([...lista, item])
    // total se actualiza solo
  }

  // Añadido
  return (
    <p>
      {total} elementos
      <button onClick={() => añadir('uno')}>Añadir</button>
    </p>
  )
}

function OtrosEjemplos() {
  const tareas = [{ hecha: true }, { hecha: false }]
  const carrito = [{ precio: 10 }, { precio: 5 }]
  const nombre = 'Ana'
  const apellido = 'García'

  // Otros ejemplos de variables derivadas
  const tareasHechas = tareas.filter(t => t.hecha)
  const precioTotal = carrito.reduce((s, p) => s + p.precio, 0)
  const nombreCompleto = `${nombre} ${apellido}`

  // Añadido
  return <p>{tareasHechas.length} · {precioTotal} € · {nombreCompleto}</p>
}

export default function Ejemplo() {
  return (
    <>
      <Mal />
      <Bien />
      <OtrosEjemplos />
    </>
  )
}
