import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import "../styles/catalogo.css";

export default function Productos({ filtro }) {
  const { agregarAlCarrito } = useContext(CartContext);
  const [productos, setProductos] = useState([]);

  // 🔥 Cargar productos del backend al montar el componente
  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:8081/productos", {
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : undefined,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
      })
      .catch((err) => console.error("Error al obtener productos:", err));
  }, []);

  // 🔍 Mantener tu filtro
  const productosFiltrados = filtro
    ? productos.filter((p) => p.tipo === filtro)
    : productos;

  return (
    <div className="productos">
      {productosFiltrados.map((prod) => (
        <div key={prod.id} className="producto-card">
          <img src={prod.imagenUrl} alt={prod.nombre} />
          <h3>{prod.nombre}</h3>
          <p>{prod.descripcion}</p>
          <span className="precio">${prod.precio.toLocaleString()}</span>

          <button onClick={() => agregarAlCarrito(prod)}>
            Agregar al Carrito
          </button>
        </div>
      ))}
    </div>
  );
}
