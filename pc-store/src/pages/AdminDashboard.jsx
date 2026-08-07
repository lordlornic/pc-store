import { useState, useEffect } from "react";
import { FiPlus, FiTrash2, FiEdit, FiPackage, FiDollarSign, FiShoppingBag } from "react-icons/fi";
import "../styles/admin.css";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("processors");
  const [image, setImage] = useState("");

  // جلب المنتجات من التخزين المحلي أو وضع منتجات افتراضية
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("techforge_products")) || [
      { id: 1, name: "RTX 5070 Gaming OC", price: 2999, category: "gpus", image: "https://via.placeholder.com/150" },
      { id: 2, name: "Ryzen 7 9800X3D", price: 1850, category: "processors", image: "https://via.placeholder.com/150" }
    ];
    setProducts(savedProducts);
  }, []);

  // إضافة منتج جديد
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      category,
      image: image || "https://via.placeholder.com/150"
    };

    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem("techforge_products", JSON.stringify(updatedProducts));

    // تصفير الحقول
    setName("");
    setPrice("");
    setImage("");
    alert("تم إضافة المنتج بنجاح!");
  };

  // حذف منتج
  const handleDelete = (id) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem("techforge_products", JSON.stringify(updatedProducts));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2><FiPackage /> لوحة تحكم الأدمن</h2>
        <p>إدارة منتجات متجر TechForge بسهولة ومرونة</p>
      </div>

      {/* نموذج إضافة منتج */}
      <div className="admin-card">
        <h3><FiPlus /> إضافة منتج جديد</h3>
        <form onSubmit={handleAddProduct} className="admin-form">
          <input
            type="text"
            placeholder="اسم المنتج (مثلاً: RTX 5090)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="السعر (ر.س)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="processors">المعالجات (CPU)</option>
            <option value="gpus">كرت الشاشة (GPU)</option>
            <option value="motherboards">المذربورد (Motherboard)</option>
            <option value="ram">الرامات (RAM)</option>
            <option value="cases">الكيسات (Case)</option>
          </select>
          <input
            type="text"
            placeholder="رابط الصورة (URL)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <button type="submit" className="add-btn"><FiPlus /> حفظ وإضافة المنتج</button>
        </form>
      </div>

      {/* عرض المنتجات الحالية */}
      <div className="admin-card">
        <h3><FiShoppingBag /> قائمة المنتجات الحالية ({products.length})</h3>
        <div className="admin-products-list">
          {products.map((product) => (
            <div key={product.id} className="admin-product-item">
              <div className="prod-info">
                <span className="prod-name">{product.name}</span>
                <span className="prod-price">{product.price} ر.س</span>
              </div>
              <button onClick={() => handleDelete(product.id)} className="delete-btn">
                <FiTrash2 /> حذف
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;