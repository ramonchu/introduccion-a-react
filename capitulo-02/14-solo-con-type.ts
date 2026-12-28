// Capítulo 2 · ¿type o interface? › Alias de tipo: flexibilidad total
// Solo funciona con type
type Id = string | number
type Resultado = 'ok' | 'error'

// Con type se lee mejor, aunque una interface también puede
type Callback = (valor: string) => void
