import { useState } from "react";
export default function Login({ iniciarSesion }) {
  const [correo, setCorreo] = useState("admin@citassalud.com");
  const [password, setPassword] = useState("Admin123");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError("");
    const resultado = await iniciarSesion(correo, password);
    if (!resultado.ok) setError(resultado.mensaje || "Correo o contraseña incorrectos.");
    setCargando(false);
  };

  return <div className="login-page"><section className="login-hero"><div><span className="badge rounded-pill text-bg-light text-primary mb-3 px-3 py-2">Atención organizada y segura</span><h1>Administra citas médicas de manera sencilla.</h1><p>Citas Salud centraliza pacientes, doctores, usuarios y consultas en una sola plataforma.</p></div></section><section className="login-side"><div className="login-box"><div className="login-logo"><div className="brand-icon"><i className="bi bi-heart-pulse-fill" /></div><div><strong style={{ fontSize: 22 }}>Citas Salud</strong><div className="muted">Sistema de Gestión Médica</div></div></div><h2>Bienvenido</h2><p className="muted mb-4">Ingresa tus datos para acceder al sistema.</p>{error && <div className="error-text">{error}</div>}<form onSubmit={enviar}><div className="mb-3"><label className="form-label">Correo electrónico</label><input className="form-control" type="email" value={correo} onChange={e => setCorreo(e.target.value)} required /></div><div className="mb-3"><label className="form-label">Contraseña</label><input className="form-control" type="password" value={password} onChange={e => setPassword(e.target.value)} required /></div><button className="btn btn-primary w-100 py-3" type="submit" disabled={cargando}><i className="bi bi-box-arrow-in-right me-2" />{cargando ? "Ingresando..." : "Iniciar sesión"}</button></form><div className="demo-box"><strong>Usuario de demostración</strong><br />admin@citassalud.com · Admin123</div></div></section></div>;
}
