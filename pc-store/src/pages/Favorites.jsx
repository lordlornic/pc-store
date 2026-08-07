import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/favorites.css"; // أو نقدر نستخدم تنسيقات قريبة للـ cart

function Favorites() {
  const { favorites = [], removeFavorite, addToCart } = useCart();

  if (favorites.length === 0) {
    return (
      <div className="cart-page container">
        <h2>قائمة المفضلة فارغة ❤️</h2>
        <Link to="/" className="back-home-btn">الرجوع للرئيسية</Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h2>المنتجات المفضلة</h2>
      
      <div className="cart-items">
        {favorites.map((item) => (
          <div key={item.id} className="cart-item-card">
            
            {/* 1. أقصى اليمين: صورة المنتج */}
            <div className="item-image-box">
              <img src={item.image} alt={item.name} />
            </div>

            {/* 2. الوسط: اسم المنتج، زر نقل للسلة، زر الحذف */}
            <div className="item-details">
              <h3>{item.name}</h3>
              <div className="favorite-actions-row">
                <button 
                  className="move-to-cart-btn" 
                  onClick={() => {
                    addToCart(item);
                    removeFavorite(item.id);
                  }}
                >
                  نقل للسلة 🛒
                </button>
                <button className="remove-btn" onClick={() => removeFavorite(item.id)}>
                  حذف
                </button>
              </div>
            </div>

            {/* 3. أقصى اليسار: السعر */}
            <div className="item-price">
              <strong>{item.price} ريال</strong>
            </div>

          </div>
        ))}
      </div>

      <div className="cart-actions">
        <Link to="/" className="back-home-btn">
          الرجوع للرئيسية
        </Link>
      </div>
    </div>
  );
}

export default Favorites;