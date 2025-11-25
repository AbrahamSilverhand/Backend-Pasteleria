import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { BrowserRouter } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import { PedidoProvider } from "./context/PedidoContext";
import './styles/styles.css';


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <CartProvider>
          <PedidoProvider>
            <App />
          </PedidoProvider>
        </CartProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
