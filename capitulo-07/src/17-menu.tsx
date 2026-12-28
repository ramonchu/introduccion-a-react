// Capítulo 7 · Cuándo separar el estado › Estado local
import { useState } from 'react' // Añadido

function Menu() {
  const [abierto, setAbierto] = useState(false)

  return (
    <div>
      <button onClick={() => setAbierto(!abierto)}>
        Menú
      </button>
      {abierto && (
        <ul>
          <li>Inicio</li>
          <li>Perfil</li>
          <li>Salir</li>
        </ul>
      )}
    </div>
  )
}

export default Menu // Añadido
