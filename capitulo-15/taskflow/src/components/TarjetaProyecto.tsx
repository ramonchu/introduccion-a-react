// src/components/TarjetaProyecto.tsx
import { Link } from "react-router";
import type { Proyecto } from "../types";

type TarjetaProyectoProps = { proyecto: Proyecto };

export function TarjetaProyecto({ proyecto }: TarjetaProyectoProps) {
  return (
    <article>
      <h2>
        <Link to={`/proyectos/${proyecto.id}/tareas`}>
          {proyecto.nombre}
        </Link>
      </h2>
      <p>{proyecto.descripcion}</p>
      <p>Tareas pendientes: {proyecto.tareasPendientes}</p>
    </article>
  );
}
