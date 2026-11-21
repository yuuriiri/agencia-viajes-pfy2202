import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        ✈ Agencia de Viajes
      </NavLink>
      <div className="navbar-links">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/destinos">Destinos</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;