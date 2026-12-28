// Capítulo 1 · Tipos literales y uniones de literales › Narrowing con type guards
class Perro {
  ladrar() { return '¡Guau!' }
}

class Gato {
  maullar() { return '¡Miau!' }
}

function hablar(animal: Perro | Gato): string {
  if (animal instanceof Perro) {
    return animal.ladrar()
  }
  return animal.maullar()
}

console.log(hablar(new Perro()))
console.log(hablar(new Gato()))
