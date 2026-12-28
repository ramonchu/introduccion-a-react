// Capítulo 4 · Importar recursos estáticos › SVGs
import Icono from '../assets/icono.svg?react'

function Boton() {
  return (
    <button>
      <Icono className="icono-boton" />
      Guardar
    </button>
  )
}

export default Boton // Añadido
