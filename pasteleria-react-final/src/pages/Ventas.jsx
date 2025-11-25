import { useState } from "react";
import { api } from "../api";

export default function Ventas() {
  const [idUsuario, setIdUsuario] = useState("");
  const [detalles, setDetalles] = useState([]);

  async function crearVenta() {
    const token = localStorage.getItem("token");

    const data = await api("/ventas", "POST", {
      idUsuario: Number(idUsuario),
      detalles
    }, token);

    console.log(data);
    alert("Venta creada con ID: " + data.id);
  }

  return (
    <div>
      <h1>Crear Venta</h1>

      <input
        placeholder="ID Usuario"
        type="number"
        onChange={e => setIdUsuario(e.target.value)}
      />

      <button onClick={crearVenta}>Crear Venta</button>
    </div>
  );
}
