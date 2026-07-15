import { useState } from "react";
import Sidebar from "./Sidebar";
export default function Layout({ children, pagina, cambiarPagina, usuario, salir, titulo }){
 const [menu,setMenu]=useState(false);
 const ir=(p)=>{cambiarPagina(p);setMenu(false)};
 return <div className="app-shell"><Sidebar pagina={pagina} cambiarPagina={ir} usuario={usuario} salir={salir} abierto={menu}/><main className="main"><header className="topbar"><div className="d-flex align-items-center gap-3"><button className="btn btn-light mobile-menu" onClick={()=>setMenu(!menu)}><i className="bi bi-list"/></button><h1>{titulo}</h1></div><div className="d-flex align-items-center gap-2"><span className="badge text-bg-light px-3 py-2"><i className="bi bi-calendar3 me-2"/>{new Date().toLocaleDateString("es-MX",{day:"2-digit",month:"long",year:"numeric"})}</span></div></header><div className="content">{children}</div></main></div>
}
