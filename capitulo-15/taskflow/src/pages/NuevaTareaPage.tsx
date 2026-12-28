// src/pages/NuevaTareaPage.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import { z } from "zod";
import { useTareas } from "../hooks/useTareas";
import type { Tarea } from "../types";

const esquema = z.object({
  titulo: z
    .string()
    .trim()
    .min(3, "El título necesita al menos 3 caracteres"),
  descripcion: z.string(),
  estado: z.enum(["pendiente", "en_progreso", "completada"]),
  fechaLimite: z.string(), // vacío si no hay fecha
});

type FormValues = z.infer<typeof esquema>;

export default function NuevaTareaPage() {
  const { id: proyectoId = "", tareaId } = useParams();
  const { state } = useLocation();
  const tarea = (state as { tarea?: Tarea } | null)?.tarea;
  const navigate = useNavigate();
  const { guardar } = useTareas(proyectoId);
  const lista = `/proyectos/${proyectoId}/tareas`;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(esquema),
    defaultValues: {
      titulo: tarea?.titulo ?? "",
      descripcion: tarea?.descripcion ?? "",
      estado: tarea?.estado ?? "pendiente",
      fechaLimite: tarea?.fechaLimite ?? "",
    },
  });

  function onSubmit(valores: FormValues) {
    const datos = {
      ...valores,
      fechaLimite: valores.fechaLimite || null,
      asignadoA: tarea?.asignadoA ?? null,
    };
    guardar.mutate(
      { id: tareaId, datos },
      { onSuccess: () => navigate(lista) }
    );
  }

  if (tareaId && !tarea) {
    return <Navigate to={lista} replace />;
  }

  return (
    <main>
      <h1>{tareaId ? "Editar tarea" : "Nueva tarea"}</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>
          Título
          <input {...register("titulo")} />
        </label>
        {errors.titulo && <p role="alert">{errors.titulo.message}</p>}

        <label>
          Descripción
          <textarea rows={3} {...register("descripcion")} />
        </label>

        <label>
          Estado
          <select {...register("estado")}>
            <option value="pendiente">Pendiente</option>
            <option value="en_progreso">En progreso</option>
            <option value="completada">Completada</option>
          </select>
        </label>

        <label>
          Fecha límite
          <input type="date" {...register("fechaLimite")} />
        </label>

        <button type="submit" disabled={guardar.isPending}>
          {guardar.isPending ? "Guardando..." : "Guardar"}
        </button>
        {guardar.isError && (
          <p role="alert">No se pudo guardar la tarea.</p>
        )}
      </form>
      <Link to={lista}>Cancelar</Link>
    </main>
  );
}
