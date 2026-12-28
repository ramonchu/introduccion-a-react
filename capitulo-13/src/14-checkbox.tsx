// Capítulo 13 · Select, checkbox y radio › Checkbox
import { useForm } from 'react-hook-form' // Añadido

type Prefs = { aceptaTerminos: boolean }

function CampoTerminos() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Prefs>()

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <label>
        <input
          type="checkbox"
          {...register('aceptaTerminos', {
            required: 'Debes aceptar los términos',
          })}
        />
        Acepto los términos y condiciones
      </label>
      {errors.aceptaTerminos && (
        <span className="error">
          {errors.aceptaTerminos.message}
        </span>
      )}
      <button type="submit">Continuar</button>
    </form>
  )
}

export default CampoTerminos // Añadido
