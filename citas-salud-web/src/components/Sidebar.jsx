const opciones = [
  ["dashboard", "bi-grid-1x2-fill", "Dashboard"],
  ["pacientes", "bi-people-fill", "Pacientes"],
  ["citas", "bi-calendar2-check-fill", "Citas"],
  ["doctores", "bi-person-badge-fill", "Doctores"],
  ["usuarios", "bi-shield-lock-fill", "Usuarios"]
];

export default function Sidebar({ pagina, cambiarPagina, usuario, salir, abierto }) {
  return <aside className={`sidebar ${abierto ? "open" : ""}`}>
    <div className="brand"><div className="brand-icon"><i className="bi bi-heart-pulse-fill"/></div><div><h2>Citas Salud</h2><small>Gestión médica</small></div></div>
    <nav className="nav-list">
      {opciones.map(([id, icono, texto]) => <button key={id} className={`nav-item ${pagina===id?"active":""}`} onClick={()=>cambiarPagina(id)}><i className={`bi ${icono}`}/><span>{texto}</span></button>)}
    </nav>
    <div className="sidebar-footer">
      <div className="user-mini"><div className="avatar">{usuario.nombre.charAt(0)}</div><div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{usuario.nombre}</div><small style={{opacity:.72}}>{usuario.rol}</small></div><button className="btn btn-sm btn-outline-light" onClick={salir} title="Cerrar sesión"><i className="bi bi-box-arrow-right"/></button></div>
    </div>
  </aside>
}
