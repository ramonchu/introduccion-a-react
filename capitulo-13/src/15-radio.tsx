// Capítulo 13 · Select, checkbox y radio › Radio buttons
import { useForm } from 'react-hook-form' // Añadido

type Plan = { suscripcion: string }

function CampoSuscripcion() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Plan>()

  // Un solo registro con su regla para los tres radios
  const plan = register('suscripcion', {
    required: 'Elige un plan',
  })

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <fieldset>
        <legend>Plan de suscripción</legend>
        <label>
          <input
            type="radio"
            value="basico"
            {...plan}
          />
          Básico
        </label>
        <label>
          <input
            type="radio"
            value="pro"
            {...plan}
          />
          Pro
        </label>
        <label>
          <input
            type="radio"
            value="empresa"
            {...plan}
          />
          Empresa
        </label>
      </fieldset>
      {errors.suscripcion && (
        <span className="error">
          {errors.suscripcion.message}
        </span>
      )}
      <button type="submit">Contratar</button>
    </form>
  )
}

export default CampoSuscripcion // Añadido
