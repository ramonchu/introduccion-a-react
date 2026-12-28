// Capítulo 7 · Actualizaciones funcionales › Cuándo usar cada forma
import { useEffect, useState } from 'react' // Añadido

// Añadido: componente que da contexto a los tres fragmentos
export default function Ejemplo() {
  const [count, setCount] = useState(0)
  const [activo, setActivo] = useState(false)
  const [nombre, setNombre] = useState('')
  const [lista, setLista] = useState<string[]>([])
  const [datos, setDatos] = useState({ campo: '' })
  const [segundos, setSegundos] = useState(0)

  function directa(e: React.ChangeEvent<HTMLInputElement>) {
    // Forma directa: suficiente para un solo cambio
    setCount(count + 1)
    setActivo(!activo)
    setNombre(e.target.value)
  }

  function funcional(nuevoItem: string, valor: string) { // Añadido
    // Forma funcional: cuando el valor previo importa
    setCount(prev => prev + 1)
    setLista(prev => [...prev, nuevoItem])
    setDatos(prev => ({ ...prev, campo: valor }))
  }

  useEffect(() => {
    const id = // Añadido
    setInterval(() => {
      setSegundos(s => s + 1) // forma funcional dentro de un intervalo
    }, 1000)
    return () => clearInterval(id) // Añadido
  }, [])

  return (
    <>
      <input value={nombre} onChange={directa} placeholder="Nombre" />
      <button onClick={() => funcional('uno', 'valor')}>Forma funcional</button>
      <p>{JSON.stringify({ count, activo, nombre, lista, datos, segundos })}</p>
    </>
  )
}
