// Capítulo 7 · El problema sin estado
function Contador() {
  let cuenta = 0

  function incrementar() {
    cuenta = cuenta + 1
    console.log('Cuenta:', cuenta)
  }

  return (
    <div>
      <p>Valor: {cuenta}</p>
      <button onClick={incrementar}>+</button>
    </div>
  )
}

export default Contador // Añadido
