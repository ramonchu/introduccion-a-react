// Capítulo 1 · Tipos de utilidad básicos › Caso práctico combinado
type Usuario = {
  id: number
  nombre: string
  email: string
  rol: 'admin' | 'usuario'
  creadoEn: string
}

// Lo que el formulario puede editar
type CamposEditables = Omit<Usuario, 'id' | 'creadoEn' | 'rol'>

// Lo que se envía al servidor (solo lo que cambió)
type PatchUsuario = Partial<CamposEditables>

function guardarCambios(
  usuarioId: number,
  cambios: PatchUsuario
): void {
  console.log(`Actualizando usuario ${usuarioId}:`, cambios)
}

guardarCambios(1, { nombre: 'Ana García' })
guardarCambios(2, { email: 'nuevo@mail.com', nombre: 'Luis P.' })
