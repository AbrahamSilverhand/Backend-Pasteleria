import { useState, useContext } from "react";
import { api } from "../api";
import { UserContext } from "../context/UserContext";

export default function Login() {
  const { registrarUsuario } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    // 1️⃣ Hacer login en backend
    const data = await api("/auth/login", "POST", { email, password });

    if (!data.token) {
      alert("Credenciales inválidas");
      return;
    }

    // 2️⃣ Guardar token
    localStorage.setItem("token", data.token);

    // 3️⃣ Obtener datos completos del usuario usando su email
    const usuarios = await api("/usuarios", "GET", null, data.token);

    const usuarioCompleto = usuarios.find((u) => u.email === email);

    if (!usuarioCompleto) {
      alert("No se pudo obtener la información del usuario.");
      return;
    }

    // 4️⃣ Guardar usuario completo en UserContext + localStorage
    registrarUsuario(usuarioCompleto);

    alert("¡Login exitoso!");

    // 5️⃣ Redirigir
    window.location.href = "/catalogo";
  }

  return (
    <div className="login-container">
      <h2>Iniciar sesión</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          placeholder="Contraseña"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}
