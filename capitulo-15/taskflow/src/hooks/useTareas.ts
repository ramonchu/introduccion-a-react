// src/hooks/useTareas.ts
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  actualizarTarea,
  crearTarea,
  eliminarTarea,
  obtenerTareas,
} from "../services/api";
import type { DatosTarea } from "../types";

export function useTareas(proyectoId: string) {
  const queryClient = useQueryClient();

  function refrescar() {
    queryClient.invalidateQueries({
      queryKey: ["tareas", proyectoId],
    });
    queryClient.invalidateQueries({ queryKey: ["proyectos"] });
  }

  const consulta = useQuery({
    queryKey: ["tareas", proyectoId],
    queryFn: () => obtenerTareas(proyectoId),
  });

  // Con id actualiza la tarea; sin id, la crea
  const guardar = useMutation({
    mutationFn: ({ id, datos }: { id?: string; datos: DatosTarea }) =>
      id ? actualizarTarea(id, datos) : crearTarea(proyectoId, datos),
    onSuccess: refrescar,
  });

  const eliminar = useMutation({
    mutationFn: eliminarTarea,
    onSuccess: refrescar,
  });

  return { consulta, guardar, eliminar };
}
