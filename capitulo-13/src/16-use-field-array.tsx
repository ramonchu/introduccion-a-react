// Capítulo 13 · Formularios dinámicos › Configurar useFieldArray
import { useForm, useFieldArray } from 'react-hook-form'

type Habilidad = {
  nombre: string
}

type PerfilProfesional = {
  nombre: string
  habilidades: Habilidad[]
}

function FormularioHabilidades() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PerfilProfesional>({
    defaultValues: {
      nombre: '',
      habilidades: [{ nombre: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'habilidades',
  })

  function onSubmit(data: PerfilProfesional) {
    console.log('Perfil:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        Nombre
        <input
          type="text"
          {...register('nombre', {
            required: 'El nombre es obligatorio',
          })}
        />
        {errors.nombre && (
          <span className="error">
            {errors.nombre.message}
          </span>
        )}
      </label>

      <fieldset>
        <legend>Habilidades</legend>

        {fields.map((field, index) => (
          // Usa field.id, nunca el índice
          <div key={field.id}>
            <input
              type="text"
              {...register(
                `habilidades.${index}.nombre`,
                {
                  required: 'Introduce una habilidad',
                }
              )}
              placeholder="p. ej. TypeScript"
            />
            {errors.habilidades?.[index]?.nombre && (
              <span className="error">
                {errors.habilidades?.[index]?.nombre?.message}
              </span>
            )}
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
            >
              Eliminar
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => append({ nombre: '' })}
        >
          + Añadir habilidad
        </button>
      </fieldset>

      <button type="submit">Guardar perfil</button>
    </form>
  )
}

export default FormularioHabilidades
