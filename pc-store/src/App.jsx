import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import ServicesSchedule from "./pages/ServicesSchedule";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Consultation from "./pages/Consultation";
import Favorites from "./pages/Favorites";
import Orders from "./pages/Orders";
import Build from "./pages/Build";
import Repair from "./pages/Repair";
import Contact from "./pages/Contact";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import ServicePricesAdmin from "./pages/ServicePricesAdmin";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content-wrapper">
        <Header />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/schedule" element={<ServicesSchedule />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />

            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/consultation" element={<Consultation />} />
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
            <Route
              path="/admin/service-prices"
              element={
                <ProtectedRoute>
                  <ServicePricesAdmin />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        <Chat />
      </div>
    </div>
  );
}

export default App;
