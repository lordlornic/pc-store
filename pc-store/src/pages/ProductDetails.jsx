import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import defaultProducts from "../data/products";
import { useCart } from "../context/CartContext";
// إذا كان عندك ملف تصميم خاص بصفحة التفاصيل، تقدر تفعله هنا:
// import "../styles/productDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, addFavorite } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // جلب المنتجات الأساسية وتلك المضافة من لوحة التحكم (Admin)
    const savedProducts = localStorage.getItem("products");
    const adminProducts = savedProducts ? JSON.parse(savedProducts) : [];
    const allProducts = [...defaultProducts, ...adminProducts];

    // البحث عن المنتج المطابق للـ id
    const foundProduct = allProducts.find(
      (item) => String(item.id) === String(id)
    );
    setProduct(foundProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="container" style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>المنتج غير موجود ❌</h2>
        <Link to="/products" className="back-home-btn" style={{ display: "inline-block", marginTop: "20px" }}>
          العودة للمتجر
        </Link>
      </div>
    );
  }

  return (
    <section className="product-details container" style={{ padding: "60px 20px", display: "flex", gap: "40px", alignItems: "center", flexWrap: "wrap" }}>
      
      {/* صورة المنتج */}
      <div style={{ flex: "1", minWidth: "300px", background: "var(--card)", padding: "20px", borderRadius: "var(--radius)", border: "1px solid var(--border)", textAlign: "center" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", maxHeight: "400px", objectFit: "contain", borderRadius: "10px" }}
        />
      </div>

      {/* تفاصيل المنتج */}
      <div style={{ flex: "1", minWidth: "300px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <span style={{ color: "var(--gold)", fontWeight: "600", fontSize: "14px" }}>
          {product.category}
        </span>
        
        <h1 style={{ fontSize: "28px", fontWeight: "700" }}>
          {product.name}
        </h1>

        <h2 style={{ fontSize: "24px", fontWeight: "800", color: "var(--gold)" }}>
          {product.price} ريال
        </h2>

        <p style={{ color: "var(--text)", opacity: "0.8", lineHeight: "1.6" }}>
          {product.description || "لا توجد تفاصيل إضافية متاحة لهذا المنتج حالياً."}
        </p>

        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="checkout-btn"
            style={{ flex: 1, padding: "14px", cursor: "pointer" }}
          >
            {product.stock === 0 ? "نفد المخزون" : "أضف للسلة 🛒"}
          </button>

          <button
            onClick={() => addFavorite(product)}
            style={{
              padding: "14px 20px",
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)",
              borderRadius: "var(--radius)",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            إضافة للمفضلة ❤️
          </button>
        </div>
        
        <div style={{ marginTop: "15px" }}>
          <Link to="/products" style={{ color: "var(--text)", textDecoration: "underline", fontSize: "14px" }}>
            ← العودة لقائمة المنتجات
          </Link>
        </div>
      </div>

    </section>
  );
}

export default ProductDetails;
