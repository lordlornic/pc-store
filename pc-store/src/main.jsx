
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { ServiceOrderProvider } from "./context/ServiceOrderProvider";
import App from "./App.jsx";

import "./styles/global.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/products.css";
import "./styles/cart.css";
import "./styles/footer.css";
import "./styles/sidebar.css";
import "./styles/consultation.css";
import "./styles/favorites.css";
import "./styles/build.css";
import "./styles/repair.css";
import "./styles/contact.css";
import "./styles/checkout.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <ServiceOrderProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ServiceOrderProvider>
    </CartProvider>
  </StrictMode>
);

