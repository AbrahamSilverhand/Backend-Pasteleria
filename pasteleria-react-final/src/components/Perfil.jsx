import { useContext, useState, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { api } from "../api";
import "../styles/forms.css";

export default function Perfil() {
  const { usuario, actualizarPerfil } = useContext(UserContext);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  // 🔥 Cargar datos reales del UserContext
  useEffect(() => {
    if (usuario) {
      setNombre(usuario.nombre);
      setEmail(usuario.email);
    }
  }, [usuario]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !email) {
      setError("Todos los campos son obligatorios.");
      setMensaje("");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      // 🔥 Actualizar usuario en backend
      const res = await api(`/usuarios/${usuario.id}`, "PUT", {
        nombre,
        email,
      }, token);

      // Actualización correcta
      actualizarPerfil(res);

      setMensaje("Perfil actualizado con éxito 🎉");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Error al actualizar perfil.");
      setMensaje("");
    }
  };

  if (!usuario) {
    return <p>Debes iniciar sesión para ver tu perfil.</p>;
  }

  return (
    <section id="perfil" className="perfil">
      <h2>Perfil del Usuario</h2>

      <form onSubmit={handleSubmit} className="form-registro">
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Actualizar</button>
      </form>

      {error && <p className="alerta-error">{error}</p>}
      {mensaje && <p className="alerta-ok">{mensaje}</p>}
    </section>
  );
}
