// Capítulo 3 · Tipos de utilidad › Record
const puntuaciones: Record<
  string,
  number
> = {}

puntuaciones["Ana"] = 95
puntuaciones["Luis"] = 87

console.log(puntuaciones["Ana"])
