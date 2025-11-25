import { useEffect, useState } from "react";
import { api } from "../api";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    api("/productos", "GET", null, token).then(setProductos);
  }, []);

  return (
    <div>
      <h1>Productos</h1>
      <ul>
        {productos.map(p => (
          <li key={p.id}>
            {p.nombre} - ${p.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}
