import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import App from "./App.jsx";

// استيراد ملفات التصميم الأساسية والتنسيقات الإضافية
import "./styles/global.css";
// إذا عندك ملفات CSS ثانية عامة تبيها تشتغل دايم، استوردها هنا:
// import "./styles/header.css"; 
// import "./styles/theme.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>
);