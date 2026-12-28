// src/components/TareaItem.tsx
import type { EstadoTarea, Tarea } from "../types";

const ETIQUETAS: Record<EstadoTarea, string> = {
  pendiente: "Pendiente",
  en_progreso: "En progreso",
  completada: "Completada",
};

type TareaItemProps = {
  tarea: Tarea;
  onEditar: () => void;
  onEliminar: () => void;
};

export function TareaItem({
  tarea,
  onEditar,
  onEliminar,
}: TareaItemProps) {
  return (
    <li>
      <strong>{tarea.titulo}</strong> · {ETIQUETAS[tarea.estado]}
      {tarea.fechaLimite && ` · Hasta el ${tarea.fechaLimite}`}
      {tarea.descripcion && <p>{tarea.descripcion}</p>}
      <div>
        <button onClick={onEditar}>Editar</button>{" "}
        <button onClick={onEliminar}>Eliminar</button>
      </div>
    </li>
  );
}
