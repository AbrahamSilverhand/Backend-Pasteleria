import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const saved = localStorage.getItem("usuario");
    return saved ? JSON.parse(saved) : null;
  });

  // Guardar usuario completo después del login
  const registrarUsuario = (userData) => {
    setUsuario(userData);
    localStorage.setItem("usuario", JSON.stringify(userData));
  };

  const cerrarSesion = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
  };

  const actualizarPerfil = (data) => {
    const updated = { ...usuario, ...data };
    setUsuario(updated);
    localStorage.setItem("usuario", JSON.stringify(updated));
  };

  return (
    <UserContext.Provider
      value={{
        usuario,
        registrarUsuario,
        actualizarPerfil,
        cerrarSesion,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
