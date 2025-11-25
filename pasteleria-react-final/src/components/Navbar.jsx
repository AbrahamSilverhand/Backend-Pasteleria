import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import logo from "../assets/logo.png";
import "../styles/navbar.css";

export default function Navbar() {
  const { usuario, cerrarSesion } = useContext(UserContext);

  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Logo Pastelería" className="logo" />
        <h1 className="nombre-sitio">Pastelería 1000 Sabores</h1>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/catalogo">Catálogo</Link></li>

        {!usuario && (
          <>
            <li><Link to="/registro">Registro</Link></li>
            <li><Link to="/login">Iniciar sesión</Link></li>
          </>
        )}

        {usuario && (
          <>
            <li><Link to="/perfil">Perfil</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
            <li>
              <button
                onClick={() => {
                  cerrarSesion();
                  window.location.href = "/";
                }}
                className="btn-logout"
              >
                Cerrar sesión
              </button>
            </li>
            <li className="usuario-logueado">
              <span>Bienvenido, {usuario.nombre}</span>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

