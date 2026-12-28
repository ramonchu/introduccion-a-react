// Capítulo 5 · JSX: HTML dentro de JavaScript › Regla 3: expresiones con llaves
function Saludo() {
  const nombre = 'Ana'
  const hora = new Date().getHours()

  return (
    <>
      <h1>Hola, {nombre}</h1>
      <p>Son las {hora}:00</p>
    </>
  )
}

export default Saludo // Añadido
