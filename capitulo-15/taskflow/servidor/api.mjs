// servidor/api.mjs
import { createServer } from "node:http";

const proyectos = [
  {
    id: "p1",
    nombre: "Web corporativa",
    descripcion: "Rediseño de la página de inicio",
    propietarioId: "u1",
  },
  {
    id: "p2",
    nombre: "Aplicación móvil",
    descripcion: "Primera versión para clientes",
    propietarioId: "u1",
  },
];

let siguienteId = 4;
let tareas = [
  crear("t1", "p1", "Escribir los textos", "pendiente"),
  crear("t2", "p1", "Elegir las fotos", "completada"),
  crear("t3", "p2", "Dibujar las pantallas", "en_progreso"),
];

function crear(id, proyectoId, titulo, estado) {
  return {
    id,
    proyectoId,
    titulo,
    descripcion: "",
    estado,
    fechaLimite: null,
    asignadoA: null,
  };
}

async function leerCuerpo(req) {
  let texto = "";
  for await (const trozo of req) texto += trozo;
  return JSON.parse(texto);
}

// Devuelve [código de estado, datos]
async function responder(req) {
  if (req.headers.authorization !== "Bearer fake-jwt-token") {
    return [401, { error: "Sin autorización" }];
  }

  // /api/proyectos/p1/tareas → ["proyectos", "p1", "tareas"]
  const [recurso, id, sub] = req.url.split("/").slice(2);

  if (recurso === "proyectos" && !id && req.method === "GET") {
    return [200, proyectos.map((p) => ({
      ...p,
      tareasPendientes: tareas.filter(
        (t) => t.proyectoId === p.id && t.estado === "pendiente"
      ).length,
    }))];
  }

  if (recurso === "proyectos" && sub === "tareas") {
    if (req.method === "GET") {
      return [200, tareas.filter((t) => t.proyectoId === id)];
    }
    if (req.method === "POST") {
      const datos = await leerCuerpo(req);
      const nueva = {
        ...datos,
        id: `t${siguienteId++}`,
        proyectoId: id,
      };
      tareas.push(nueva);
      return [201, nueva];
    }
  }

  const tarea = tareas.find((t) => t.id === id);
  if (recurso === "tareas" && tarea) {
    if (req.method === "PATCH") {
      Object.assign(tarea, await leerCuerpo(req));
      return [200, tarea];
    }
    if (req.method === "DELETE") {
      tareas = tareas.filter((t) => t.id !== id);
      return [204, null];
    }
  }

  return [404, { error: "No encontrado" }];
}

createServer(async (req, res) => {
  const [estado, datos] = await responder(req);
  res.writeHead(estado, { "Content-Type": "application/json" });
  res.end(datos === null ? undefined : JSON.stringify(datos));
}).listen(4000, () => {
  console.log("API en http://localhost:4000/api");
});
