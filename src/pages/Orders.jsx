import { useState, useEffect } from "react";
import { FiBox, FiClock, FiTruck, FiCheckCircle } from "react-icons/fi";
import "../styles/orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // جلب الطلبات الوهمية أو المحفوظة
    const savedOrders = JSON.parse(localStorage.getItem("techforge_orders")) || [
      {
        id: "TF-98241",
        date: "2026-08-04",
        total: 4849,
        status: "قيد التجهيز",
        items: [{ name: "RTX 5070 Gaming OC", quantity: 1, price: 2999 }, { name: "Ryzen 7 9800X3D", quantity: 1, price: 1850 }]
      },
      {
        id: "TF-87123",
        date: "2026-07-28",
        total: 1850,
        status: "تم التوصيل",
        items: [{ name: "Ryzen 7 9800X3D", quantity: 1, price: 1850 }]
      }
    ];
    setOrders(savedOrders);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case "قيد التجهيز":
        return <FiClock className="status-icon processing" />;
      case "تم الشحن":
        return <FiTruck className="status-icon shipping" />;
      case "تم التوصيل":
        return <FiCheckCircle className="status-icon delivered" />;
      default:
        return <FiBox />;
    }
  };

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h2><FiBox /> طلباتي السابقة</h2>
        <p>تابع حالة طلباتك وتفاصيل المشتريات من متجر TechForge</p>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="no-orders">ليس لديك أي طلبات سابقة حتى الآن.</div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-top">
                <div>
                  <span className="order-id">رقم الطلب: {order.id}</span>
                  <span className="order-date">تاريخ الطلب: {order.date}</span>
                </div>
                <div className={`order-status ${order.status === "تم التوصيل" ? "done" : "pend"}`}>
                  {getStatusIcon(order.status)}
                  <span>{order.status}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item-row">
                    <span>{item.name} (x{item.quantity})</span>
                    <span className="item-price">{item.price * item.quantity} ر.س</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <span>المجموع الكلي:</span>
                <span className="order-total">{order.total} ر.س</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;