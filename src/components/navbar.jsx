import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
  return (
    <header className="tech-navbar">
      <div className="navbar-container">
        
        {/* 1. أقصى اليسار: السلة، المفضلة، وتغيير الثيم */}
        <div className="nav-left-actions">
          <button className="icon-btn" title="السلة">
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
          <button className="icon-btn" title="المفضلة">
            <i className="fa-solid fa-heart"></i>
          </button>
          <button className="icon-btn" title="تغيير الثيم">
            <i className="fa-solid fa-moon"></i>
          </button>
        </div>

        {/* 2. المنتصف: شريط البحث والقوائم */}
        <div className="nav-center-content">
          <div className="search-bar-mock">
            <i className="fa-solid fa-magnifying-glass"></i>
            <span>ابحث عن 9800X3D أو RTX 5070...</span>
          </div>

          <nav className="nav-links">
            <Link to="/" className="nav-item">الرئيسية</Link>
            <Link to="/build" className="nav-item">بناء</Link>
            <Link to="/assembly" className="nav-item">تجميع</Link>
            <Link to="/maintenance" className="nav-item">الصيانة</Link>
            <Link to="/contact" className="nav-item">تواصل</Link>
          </nav>
        </div>

        {/* 3. أقصى اليمين: شعار المتجر */}
        <div className="nav-logo">
          <div className="logo-text">
            <span className="logo-highlight">TechForge</span>.sa ⚙️
          </div>
          <span className="logo-sub">Build Beyond Limits</span>
        </div>

      </div>
    </header>
  );
}