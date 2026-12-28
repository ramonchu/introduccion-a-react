// src/pages/TareasPage.tsx
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  FiltroPorEstado,
  type Filtro,
} from "../components/FiltroPorEstado";
import { TareaItem } from "../components/TareaItem";
import { useTareas } from "../hooks/useTareas";

export default function TareasPage() {
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const { consulta, eliminar } = useTareas(id);

  if (consulta.isLoading) return <p>Cargando...</p>;
  if (consulta.isError) {
    return (
      <div role="alert">
        <p>No se pudieron cargar las tareas.</p>
        <button onClick={() => consulta.refetch()}>
          Reintentar
        </button>
      </div>
    );
  }

  const tareas = consulta.data ?? [];
  const visibles = tareas.filter(
    (t) => filtro === "todas" || t.estado === filtro
  );

  return (
    <main>
      <Link to="/proyectos">Volver a proyectos</Link>
      <h1>Tareas</h1>
      <p>
        <FiltroPorEstado valor={filtro} onCambio={setFiltro} />{" "}
        <Link to={`/proyectos/${id}/tareas/nueva`}>Nueva tarea</Link>
      </p>

      {visibles.length === 0 && <p>No hay tareas.</p>}
      <ul>
        {visibles.map((tarea) => (
          <TareaItem
            key={tarea.id}
            tarea={tarea}
            onEliminar={() => eliminar.mutate(tarea.id)}
            onEditar={() =>
              navigate(
                `/proyectos/${id}/tareas/${tarea.id}/editar`,
                { state: { tarea } }
              )
            }
          />
        ))}
      </ul>
      {eliminar.isError && (
        <p role="alert">No se pudo eliminar la tarea.</p>
      )}
    </main>
  );
}
