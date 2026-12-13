import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          Universidad XYZ · Eventos Académicos
        </NavLink>
        <div className="navbar-nav ms-auto gap-2">
          <NavLink className="nav-link" to="/">
            Gestión de Eventos
          </NavLink>
          <NavLink className="nav-link" to="/participantes">
            Participantes e Inscripciones
          </NavLink>
        </div>
      </div>
    </nav>
  );
}