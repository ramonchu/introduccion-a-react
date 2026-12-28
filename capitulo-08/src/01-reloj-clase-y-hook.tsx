// Capítulo 8 · El ciclo de vida de un componente funcional
import { Component, useEffect, useState } from 'react'

// Con clases: lógica repartida en varios métodos
class RelojDeClase extends Component {
  state = { segundos: 0 }
  id = 0
  componentDidMount() {
    this.id = window.setInterval(() => this.tick(), 1000)
  }
  componentWillUnmount() { clearInterval(this.id) }
  tick() {
    this.setState({ segundos: this.state.segundos + 1 })
  }
  render() { return <p>Segundos: {this.state.segundos}</p> }
}

// Con hooks: lógica en un solo lugar
function Reloj() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setSegundos(s => s + 1)
    }, 1000)
    return () => clearInterval(id) // limpieza junto al arranque
  }, [])

  return <p>Segundos: {segundos}</p>
}

// Añadido: los dos relojes juntos
export default function Ejemplo() {
  return (
    <>
      <RelojDeClase />
      <Reloj />
    </>
  )
}
