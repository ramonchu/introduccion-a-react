// Capítulo 7 · Inicialización diferida del estado › Cuándo importa la diferencia
import { useState } from 'react' // Añadido

// Añadido: lo que el fragmento da por supuesto y su componente
const archivoCSV = 'id,nombre\n1,Ana\n2,Luis'
function procesarArchivoGrande(csv: string): string[][] {
  return csv.split('\n').map((linea) => linea.split(','))
}

export default function Ejemplo() {
  // Equivalentes en práctica: usa la forma directa
  const [cuenta, setCuenta] = useState(0)
  const [nombre, setNombre] = useState('')

  // Aquí sí importa: usa la función inicializadora
  const [config, setConfig] = useState(
    () => JSON.parse(localStorage.getItem('config') ?? '{}')
  )
  const [datos, setDatos] = useState(
    () => procesarArchivoGrande(archivoCSV)
  )

  // Añadido: muestra los valores y usa los setters
  return (
    <button
      onClick={() => {
        setCuenta(cuenta + 1)
        setNombre('Ana')
        setConfig({ ...config, tema: 'oscuro' })
        setDatos([...datos])
      }}
    >
      {JSON.stringify({ cuenta, nombre, config, datos })}
    </button>
  )
}
