import { useState } from "react";
import { api } from "../api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const data = await api("/auth/registro", "POST", { email, password, nombre });

    if (data.id) {
      alert("Registro exitoso");
    } else {
      alert("Error al registrar");
    }
  }

  return (
    <div>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nombre" onChange={e => setNombre(e.target.value)} />
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input placeholder="Contraseña" type="password" onChange={e => setPassword(e.target.value)} />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}
