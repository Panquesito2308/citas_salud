import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Pacientes from "./pages/Pacientes";
import Citas from "./pages/Citas";
import Doctores from "./pages/Doctores";
import Usuarios from "./pages/Usuarios";
import Layout from "./components/Layout";
import { usuariosIniciales, citasIniciales, doctoresIniciales } from "./data/inicial";
import { api } from "./services/api";
import "./styles/app.css";

const cargar = (clave, inicial) => {
  try { return JSON.parse(localStorage.getItem(clave)) || inicial; }
  catch { return inicial; }
};

export default function App() {
  const [usuario, setUsuario] = useState(() => cargar("cs_usuario", null));
  const [pagina, setPagina] = useState("dashboard");
  const [pacientes, setPacientes] = useState([]);
  const [citas, setCitas] = useState(() => cargar("cs_citas", citasIniciales));
  const [doctores, setDoctores] = useState(() => cargar("cs_doctores", doctoresIniciales));
  const [errorApi, setErrorApi] = useState("");

  useEffect(() => localStorage.setItem("cs_citas", JSON.stringify(citas)), [citas]);
  useEffect(() => localStorage.setItem("cs_doctores", JSON.stringify(doctores)), [doctores]);

  const cargarPacientes = async () => {
    try {
      setPacientes(await api.listarPacientes());
      setErrorApi("");
    } catch (error) {
      setErrorApi(error.message);
    }
  };

  useEffect(() => {
    if (usuario && localStorage.getItem("cs_token")) cargarPacientes();
  }, [usuario]);

  const iniciar = async (correo, password) => {
    try {
      const datos = await api.login(correo, password);
      setUsuario(datos.usuario);
      localStorage.setItem("cs_usuario", JSON.stringify(datos.usuario));
      localStorage.setItem("cs_token", datos.token);
      setErrorApi("");
      return { ok: true };
    } catch (error) {
      return { ok: false, mensaje: error.message };
    }
  };

  const salir = () => {
    setUsuario(null);
    setPacientes([]);
    localStorage.removeItem("cs_usuario");
    localStorage.removeItem("cs_token");
  };

  if (!usuario) return <Login iniciarSesion={iniciar} />;

  const titulos = { dashboard: "Dashboard", pacientes: "Pacientes", citas: "Citas médicas", doctores: "Doctores", usuarios: "Usuarios" };
  let contenido = <Dashboard pacientes={pacientes} citas={citas} doctores={doctores} />;
  if (pagina === "pacientes") contenido = <Pacientes pacientes={pacientes} setPacientes={setPacientes} recargar={cargarPacientes} />;
  if (pagina === "citas") contenido = <Citas citas={citas} setCitas={setCitas} pacientes={pacientes} doctores={doctores} />;
  if (pagina === "doctores") contenido = <Doctores doctores={doctores} setDoctores={setDoctores} />;
  if (pagina === "usuarios") contenido = <Usuarios usuarios={usuariosIniciales} />;

  return (
    <Layout pagina={pagina} cambiarPagina={setPagina} usuario={usuario} salir={salir} titulo={titulos[pagina]}>
      {errorApi && <div className="alert alert-danger">API: {errorApi}</div>}
      {contenido}
    </Layout>
  );
}
