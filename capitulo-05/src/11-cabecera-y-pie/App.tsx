// Capítulo 5 · Componentes como piezas reutilizables
import Cabecera from './Cabecera'
import Pie from './Pie'

function App() {
  return (
    <>
      <Cabecera />
      <main>
        <p>Contenido principal</p>
      </main>
      <Pie />
    </>
  )
}

export default App
