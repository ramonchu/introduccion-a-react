// Capítulo 10 · Hooks personalizados › Ejemplo 1: useLocalStorage
import useLocalStorage from './useLocalStorage'

function Preferencias() {
  const [tema, setTema] = useLocalStorage(
    'tema',
    'claro'
  )

  return (
    <div>
      <p>Tema actual: {tema}</p>
      <button
        onClick={() =>
          setTema(
            tema === 'claro' ? 'oscuro' : 'claro'
          )
        }
      >
        Cambiar tema
      </button>
    </div>
  )
}

export default Preferencias // Añadido
