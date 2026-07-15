const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function solicitud(ruta, opciones = {}) {
  const token = localStorage.getItem("cs_token");
  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opciones.headers
    }
  });
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(datos.mensaje || "Ocurrió un error al comunicarse con la API.");
  return datos;
}

export const api = {
  login: (correo, password) => solicitud("/auth/login", { method: "POST", body: JSON.stringify({ correo, password }) }),
  listarPacientes: () => solicitud("/pacientes"),
  crearPaciente: (paciente) => solicitud("/pacientes", { method: "POST", body: JSON.stringify(paciente) }),
  actualizarPaciente: (id, paciente) => solicitud(`/pacientes/${id}`, { method: "PUT", body: JSON.stringify(paciente) }),
  eliminarPaciente: (id) => solicitud(`/pacientes/${id}`, { method: "DELETE" })
};
