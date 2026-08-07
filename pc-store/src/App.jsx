import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ServicesSchedule from "./pages/ServicesSchedule";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Build from "./pages/Build";
import Repair from "./pages/Repair";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <div className="app-layout" style={{ display: "flex", position: "relative", overflowX: "hidden" }}>
      {/* القائمة الجانبية القابلة للإخفاء والإظهار */}
      <Sidebar />

      {/* محتوى الصفحة الرئيسي يأخذ العرض كامل بمرونة */}
      <div 
        className="main-content-wrapper" 
        style={{ 
          width: "100%", 
          minHeight: "100vh", 
          display: "flex", 
          flexDirection: "column" 
        }}
      >
        <Header />

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schedule" element={<ServicesSchedule />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/build" element={<Build />} />
            <Route path="/repair" element={<Repair />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;