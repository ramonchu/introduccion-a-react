// src/types/index.ts

export type EstadoTarea =
  | "pendiente"
  | "en_progreso"
  | "completada";

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
}

export interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  propietarioId: string;
  tareasPendientes: number; // lo calcula la API
}

export interface Tarea {
  id: string;
  proyectoId: string;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
  fechaLimite: string | null; // ISO 8601
  asignadoA: string | null;   // Usuario.id
}

// Al crear una tarea, la API pone el resto
export type DatosTarea = Omit<Tarea, "id" | "proyectoId">;
