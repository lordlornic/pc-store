import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  function addProduct(e) {
    e.preventDefault();
    if (!product.name || !product.price) {
      alert("الرجاء إدخال اسم المنتج والسعر على الأقل ⚠️");
      return;
    }

    const newProduct = {
      ...product,
      id: Date.now(),
      price: Number(product.price)
    };

    setProducts([...products, newProduct]);

    setProduct({
      name: "",
      price: "",
      category: "",
      image: "",
      description: ""
    });
  }

  function deleteProduct(id) {
    setProducts(products.filter(item => item.id !== id));
  }

  return (
    <section className="container" style={{ padding: "50px 20px", maxWidth: "900px", margin: "auto" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "700" }}>🛠️ لوحة التحكم وإدارة المنتجات</h1>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/admin/service-prices" className="back-home-btn" style={{ padding: "10px 20px" }}>إدارة أسعار الخدمات</Link>
          <Link to="/" className="back-home-btn" style={{ padding: "10px 20px" }}>الرئيسية</Link>
        </div>
      </div>

      {/* نموذج إضافة منتج جديد */}
      <form onSubmit={addProduct} style={{ 
        background: "var(--card)", 
        padding: "30px", 
        borderRadius: "var(--radius)", 
        border: "1px solid var(--border)", 
        boxShadow: "var(--shadow)", 
        display: "flex", 
        flexDirection: "column", 
        gap: "15px",
        marginBottom: "40px"
      }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "5px" }}>إضافة منتج جديد</h3>
        
        <input
          placeholder="اسم المنتج"
          value={product.name}
          onChange={e => setProduct({ ...product, name: e.target.value })}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="السعر (ريال)"
          value={product.price}
          onChange={e => setProduct({ ...product, price: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="التصنيف (مثال: شاشات، قطع، إكسسوارات)"
          value={product.category}
          onChange={e => setProduct({ ...product, category: e.target.value })}
          style={inputStyle}
        />

        <input
          placeholder="رابط الصورة (Image URL)"
          value={product.image}
          onChange={e => setProduct({ ...product, image: e.target.value })}
          style={inputStyle}
        />

        <textarea
          placeholder="وصف المنتج التفصيلي"
          value={product.description}
          onChange={e => setProduct({ ...product, description: e.target.value })}
          style={{ ...inputStyle, height: "100px", resize: "vertical" }}
        />

        <button type="submit" className="checkout-btn" style={{ padding: "14px", cursor: "pointer", marginTop: "10px" }}>
          إضافة المنتج للمتجر 🚀
        </button>
      </form>

      <hr style={{ borderColor: "var(--border)", marginBottom: "30px" }} />

      {/* قائمة المنتجات المضافة */}
      <h2 style={{ fontSize: "22px", marginBottom: "20px" }}>المنتجات الحالية ({products.length})</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {products.length === 0 ? (
          <p style={{ opacity: "0.7" }}>لا توجد منتجات مضافة حالياً عبر لوحة التحكم.</p>
        ) : (
          products.map(item => (
            <div key={item.id} style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center", 
              background: "var(--card)", 
              border: "1px solid var(--border)", 
              padding: "15px 20px", 
              borderRadius: "var(--radius)",
              boxShadow: "var(--shadow)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                {item.image && (
                  <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px" }} />
                )}
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: "600" }}>{item.name}</h3>
                  <p style={{ color: "var(--gold)", fontWeight: "700" }}>{item.price} ريال</p>
                </div>
              </div>

              <button
                onClick={() => deleteProduct(item.id)}
                style={{ 
                  background: "transparent", 
                  color: "#ef4444", 
                  fontWeight: "600", 
                  padding: "8px 15px", 
                  border: "1px solid #ef4444", 
                  borderRadius: "8px", 
                  cursor: "pointer",
                  transition: "0.3s"
                }}
              >
                حذف
              </button>
            </div>
          ))
        )}
      </div>

    </section>
  );
}

// تنسيق موحد للحقول لضمان مظهر أنيق
const inputStyle = {
  padding: "12px 16px",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  color: "var(--text)",
  fontSize: "15px",
  outline: "none",
  width: "100%"
};

export default Admin;
