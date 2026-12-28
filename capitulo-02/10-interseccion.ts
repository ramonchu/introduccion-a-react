// Capítulo 2 · Tipos intersección
type ConId = {
  id: number
}

type ConTimestamp = {
  creadoEn: string
  actualizadoEn: string
}

type Registro = ConId & ConTimestamp

const registro: Registro = {
  id: 1,
  creadoEn: "2024-01-15",
  actualizadoEn: "2024-03-20",
}

console.log(registro.id, registro.creadoEn)
