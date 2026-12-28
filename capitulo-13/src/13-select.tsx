// Capítulo 13 · Select, checkbox y radio › Select
import { useForm } from 'react-hook-form' // Añadido

function CampoIdioma() {
  const { register, handleSubmit } =
    useForm<{ idioma: string }>()

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <label>
        Idioma
        <select {...register('idioma')}>
          <option value="es">Español</option>
          <option value="en">Inglés</option>
          <option value="fr">Francés</option>
        </select>
      </label>
      <button type="submit">Guardar</button>
    </form>
  )
}

export default CampoIdioma // Añadido
