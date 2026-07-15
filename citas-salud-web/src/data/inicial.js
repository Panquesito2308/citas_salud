export const usuariosIniciales = [
  { id: 1, nombre: "Administrador General", correo: "admin@citassalud.com", password: "Admin123", rol: "Administrador" },
  { id: 2, nombre: "Dr. Juan Pérez", correo: "juan@citassalud.com", password: "Doctor123", rol: "Doctor" },
  { id: 3, nombre: "Dra. María López", correo: "maria@citassalud.com", password: "Doctor123", rol: "Doctor" },
  { id: 4, nombre: "Ana Gómez", correo: "ana@citassalud.com", password: "Recepcion123", rol: "Recepcionista" }
];

export const pacientesIniciales = [
  { id: 1, nombre: "Carlos Ruiz", telefono: "961 123 4567", correo: "carlos@email.com", edad: 32, sexo: "Masculino" },
  { id: 2, nombre: "María Hernández", telefono: "961 765 4321", correo: "maria@email.com", edad: 27, sexo: "Femenino" },
  { id: 3, nombre: "José Martínez", telefono: "919 222 1133", correo: "jose@email.com", edad: 45, sexo: "Masculino" }
];

export const doctoresIniciales = [
  { id: 1, nombre: "Dr. Juan Pérez", especialidad: "Medicina general", telefono: "961 111 2233", correo: "juan@citassalud.com", estado: "Disponible" },
  { id: 2, nombre: "Dra. María López", especialidad: "Pediatría", telefono: "961 555 6677", correo: "maria@citassalud.com", estado: "Disponible" },
  { id: 3, nombre: "Dr. Luis Sánchez", especialidad: "Cardiología", telefono: "961 333 4455", correo: "luis@citassalud.com", estado: "En consulta" },
  { id: 4, nombre: "Dra. Elena Gómez", especialidad: "Dermatología", telefono: "961 888 9900", correo: "elena@citassalud.com", estado: "Disponible" }
];

export const citasIniciales = [
  { id: 1, paciente: "Carlos Ruiz", doctor: "Dr. Juan Pérez", fecha: "2026-07-14", hora: "09:00", motivo: "Consulta general", estado: "Confirmada" },
  { id: 2, paciente: "María Hernández", doctor: "Dra. María López", fecha: "2026-07-14", hora: "11:30", motivo: "Revisión pediátrica", estado: "Pendiente" },
  { id: 3, paciente: "José Martínez", doctor: "Dr. Luis Sánchez", fecha: "2026-07-15", hora: "10:00", motivo: "Control cardiológico", estado: "Confirmada" }
];
