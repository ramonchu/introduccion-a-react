// Capítulo 5 · JSX: HTML dentro de JavaScript › Regla 2: atributos en camelCase
function Boton() {
  return (
    <button
      className="btn-primario"
      onClick={() => alert('clic')}
    >
      Enviar
    </button>
  )
}

export default Boton // Añadido
