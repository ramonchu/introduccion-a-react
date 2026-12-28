// Capítulo 3 · Funciones genéricas
function par<A, B>(
  primero: A,
  segundo: B
): [A, B] {
  return [primero, segundo]
}

const p = par("nombre", 28)
console.log(p[0], p[1])
