import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiCpu, FiLayers, FiTool, FiPhone, 
  FiShoppingCart, FiHeart, FiBox, FiSettings, FiLogOut, FiUser, FiChevronDown, FiChevronUp, FiMenu, FiX, FiMessageCircle
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import '../styles/sidebar.css';

export default function Sidebar() {
  const { cart = [], favorites = [] } = useCart() || {};
  const location = useLocation();
  const navigate = useNavigate();
  
  // حالة فتح وإغلاق السايدبار بالكامل عبر زر الثلاث خطوط
 const [isOpen, setIsOpen] = useState(false);

  // حالات القوائم المنسدلة الفرعية
  const [servicesOpen, setServicesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(true);

  const isAdmin = localStorage.getItem("admin") === "true";
  const currentUser = JSON.parse(localStorage.getItem("techforge_current_user"));

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const favoriteCount = favorites.length;

  function handleLogout() {
    localStorage.removeItem("admin");
    localStorage.removeItem("techforge_current_user");
    navigate("/");
    window.location.reload();
  }

  return (
    <>
      {/* زر الثلاث خطوط الثابت في أعلى الشاشة لإظهار/إخفاء السايدبار */}
      <button 
        className={`sidebar-toggle-btn ${isOpen ? 'open' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        title="القائمة الجانبية"
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* السايدبار مع التحقق من حالة الفتح والإغلاق */}
      <aside className={`global-sidebar ${isOpen ? 'visible' : 'hidden'}`}>
        <div className="sidebar-header-top">
          <div className="sidebar-logo">
            <span className="logo-highlight">        ..TechForge      </span>         ⚙️
          </div>
          <button className="sidebar-close-btn" onClick={() => setIsOpen(false)}>
            <FiX />
          </button>
        </div>

        <div className="sidebar-menu">
          <span className="menu-category">القائمة الرئيسية</span>
          <Link to="/" className={`sidebar-item ${location.pathname === '/' ? 'active' : ''}`}>
            <FiHome /> الرئيسية
          </Link>
          <Link to="/products" className={`sidebar-item ${location.pathname === '/products' ? 'active' : ''}`}>
            <FiCpu /> المتجر والقطع
          </Link>

          {/* قائمة الخدمات المنسدلة */}
          <Link to="/consultation">
  <FiMessageCircle />
  الاستشارة
</Link>
          <div className="sidebar-dropdown-wrapper">
            <div 
              className="sidebar-item dropdown-toggle-btn" 
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              <div className="toggle-title"><FiTool /> خدماتنا الاحترافية</div>
              {servicesOpen ? <FiChevronUp /> : <FiChevronDown />}
            </div>

            {servicesOpen && (
              <div className="dropdown-submenu">
                <Link to="/build" className={`sub-item ${location.pathname === '/build' ? 'active' : ''}`}>
                  بناء وتجهيز
                </Link>
                <Link to="/build" className={`sub-item ${location.pathname === '/build' ? 'active' : ''}`}>
                  تجميع وتركيب
                </Link>
                <Link to="/repair" className={`sub-item ${location.pathname === '/repair' ? 'active' : ''}`}>
                  الصيانة
                </Link>
              <Link to="/schedule" className={`sub-item ${location.pathname === '/schedule' ? 'active' : ''}`}>
             جدول الحجوزات
           </Link>
            
              </div>
            )}
          </div>

          <Link to="/contact" className={`sidebar-item ${location.pathname === '/contact' ? 'active' : ''}`}>
            <FiPhone /> تواصل معنا
          </Link>

          <span className="menu-category">حسابي والطلبات</span>
          
          <div className="sidebar-dropdown-wrapper">
            <div 
              className="sidebar-item dropdown-toggle-btn" 
              onClick={() => setAccountOpen(!accountOpen)}
            >
              <div className="toggle-title"><FiUser /> إدارة الحساب</div>
              {accountOpen ? <FiChevronUp /> : <FiChevronDown />}
            </div>

            {accountOpen && (
              <div className="dropdown-submenu">
                <Link to="/cart" className={`sub-item ${location.pathname === '/cart' ? 'active' : ''}`}>
                  <FiShoppingCart /> السلة 
                  {cartCount > 0 && <span className="side-badge">{cartCount}</span>}
                </Link>
                <Link to="/favorites" className={`sub-item ${location.pathname === '/favorites' ? 'active' : ''}`}>
                  <FiHeart /> المفضلة 
                  {favoriteCount > 0 && <span className="side-badge">{favoriteCount}</span>}
                </Link>
                <Link to="/orders" className={`sub-item ${location.pathname === '/orders' ? 'active' : ''}`}>
                  <FiBox /> طلباتي السابقة
                </Link>
              </div>
            )}
          </div>

          {isAdmin && (
            <>
              <span className="menu-category">الإدارة</span>
              <Link to="/admin" className={`sidebar-item admin-link ${location.pathname === '/admin' ? 'active' : ''}`}>
                <FiSettings /> لوحة التحكم
              </Link>
            </>
          )}
        </div>

        <div className="sidebar-footer">
          {currentUser ? (
            <div className="user-mini-box">
              <FiUser />
              <span className="user-name-text">{currentUser.name}</span>
              <button onClick={handleLogout} title="تسجيل الخروج" className="logout-side-btn">
                <FiLogOut />
              </button>
            </div>
          ) : (
            <Link to="/login" className="sidebar-item login-side">
              <FiUser /> تسجيل الدخول
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
