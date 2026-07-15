import { useMemo, useState } from "react";
import Modal from "../components/Modal";
import { api } from "../services/api";

const vacio = { nombre: "", telefono: "", correo: "", edad: "", sexo: "Femenino" };

export default function Pacientes({ pacientes, setPacientes, recargar }) {
  const [buscar, setBuscar] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(vacio);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const lista = useMemo(() => pacientes.filter(p => `${p.nombre} ${p.telefono} ${p.correo}`.toLowerCase().includes(buscar.toLowerCase())), [pacientes, buscar]);

  const abrir = (p = null) => {
    setEditando(p?.id ?? null);
    setForm(p ?? vacio);
    setError("");
    setModal(true);
  };

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError("");
    try {
      if (editando) await api.actualizarPaciente(editando, form);
      else await api.crearPaciente(form);
      await recargar();
      setModal(false);
      setForm(vacio);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar este paciente?")) return;
    try {
      await api.eliminarPaciente(id);
      setPacientes(pacientes.filter(p => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return <><div className="page-header"><div><h2>Pacientes</h2><p>CRUD conectado a la API REST y a MySQL.</p></div><button className="btn btn-primary" onClick={() => abrir()}><i className="bi bi-plus-lg me-2" />Nuevo paciente</button></div><section className="panel"><div className="panel-body"><div className="toolbar"><div className="search-box"><i className="bi bi-search" /><input className="form-control" placeholder="Buscar paciente..." value={buscar} onChange={e => setBuscar(e.target.value)} /></div></div><div className="table-responsive"><table className="data-table"><thead><tr><th>ID</th><th>Nombre</th><th>Teléfono</th><th>Correo</th><th>Edad</th><th>Sexo</th><th>Acciones</th></tr></thead><tbody>{lista.map(p => <tr key={p.id}><td>#{p.id}</td><td><strong>{p.nombre}</strong></td><td>{p.telefono}</td><td>{p.correo}</td><td>{p.edad}</td><td>{p.sexo}</td><td><div className="action-group"><button className="btn btn-sm btn-outline-primary" onClick={() => abrir(p)}><i className="bi bi-pencil" /></button><button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(p.id)}><i className="bi bi-trash" /></button></div></td></tr>)}</tbody></table>{!lista.length && <div className="empty">No se encontraron pacientes.</div>}</div></div></section>{modal && <Modal titulo={editando ? "Editar paciente" : "Registrar paciente"} cerrar={() => setModal(false)}><form onSubmit={guardar}>{error && <div className="alert alert-danger">{error}</div>}<div className="form-grid"><div className="form-group full"><label>Nombre completo</label><input className="form-control" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required /></div><div className="form-group"><label>Teléfono</label><input className="form-control" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} required /></div><div className="form-group"><label>Correo</label><input type="email" className="form-control" value={form.correo} onChange={e => setForm({ ...form, correo: e.target.value })} required /></div><div className="form-group"><label>Edad</label><input type="number" min="0" max="120" className="form-control" value={form.edad} onChange={e => setForm({ ...form, edad: e.target.value })} required /></div><div className="form-group"><label>Sexo</label><select className="form-select" value={form.sexo} onChange={e => setForm({ ...form, sexo: e.target.value })}><option>Femenino</option><option>Masculino</option><option>Otro</option></select></div></div><div className="modal-actions"><button type="button" className="btn btn-light" onClick={() => setModal(false)}>Cancelar</button><button className="btn btn-primary" disabled={guardando}>{guardando ? "Guardando..." : "Guardar"}</button></div></form></Modal>}</>;
}
