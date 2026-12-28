// Capítulo 4 · Importar recursos estáticos › SVGs
import iconoUrl from '../assets/icono.svg'

function Boton() {
  return (
    <button>
      <img src={iconoUrl} alt="" aria-hidden="true" />
      Guardar
    </button>
  )
}

export default Boton // Añadido
