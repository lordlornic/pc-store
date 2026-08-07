import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/cart.css";

function Cart() {
  const { cart = [], removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="cart-page container">
        <h2>سلة المشتريات فارغة 🛒</h2>
        <Link to="/" className="back-home-btn">الرجوع للرئيسية</Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h2>سلة المشتريات</h2>
      
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item-card">
            
            {/* 1. أقصى اليمين: صورة المنتج */}
            <div className="item-image-box">
              <img src={item.image} alt={item.name} />
            </div>

            {/* 2. الوسط: اسم المنتج، أزرار التحكم، زر الحذف */}
            <div className="item-details">
              <h3>{item.name}</h3>
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                حذف المنتج
              </button>
            </div>

            {/* 3. أقصى اليسار: السعر */}
            <div className="item-price">
              <strong>{item.price * item.quantity} ريال</strong>
            </div>

          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>المجموع الكلي: <span>{total} ريال</span></h3>
      </div>

      {/* أزرار الأسفل */}
      <div className="cart-actions">
        <Link to="/" className="back-home-btn">
          الرجوع للرئيسية
        </Link>
        <button className="checkout-btn" onClick={() => alert("جاري الانتقال لصفحة الدفع...")}>
          أكمل الدفع 💳
        </button>
      </div>
    </div>
  );
}

export default Cart;