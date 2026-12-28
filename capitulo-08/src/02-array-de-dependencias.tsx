// Capítulo 8 · useEffect básico › El array de dependencias
import { useEffect, useState } from 'react' // Añadido

// Añadido: componentes que dan contexto a los fragmentos
function SoloAlMontar() {
  useEffect(() => {
    console.log('El componente se montó')
  }, [])
  return <p>Array vacío</p> // Añadido
}

function EnCadaRender() {
  const [veces, setVeces] = useState(0)
  useEffect(() => {
    console.log('El componente se renderizó')
  })
  return ( // Añadido
    <button onClick={() => setVeces(veces + 1)}>Sin array: {veces}</button>
  )
}

function CuandoCambia() {
  const [busqueda, setBusqueda] =
    useState('')

  useEffect(() => {
    console.log('Buscar:', busqueda)
  }, [busqueda])
  return ( // Añadido
    <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
  )
}

export default function Ejemplo() {
  return (
    <>
      <SoloAlMontar />
      <EnCadaRender />
      <CuandoCambia />
    </>
  )
}
