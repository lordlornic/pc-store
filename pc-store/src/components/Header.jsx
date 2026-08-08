import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/header.css";

import {
  FiHome,
  FiTool,
  FiPhone,
  FiSun,
  FiMoon,
  FiCpu,
  FiSearch,
  FiLayers,
  FiSettings,
  FiLogOut,
  FiCalendar,
} from "react-icons/fi";

export default function Header() {
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem("admin") === "true";

  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 40) {
        setScrolled(currentScrollY > lastScrollY.current);
      } else {
        setScrolled(false);
      }

      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function changeTheme() {
    document.body.classList.toggle("dark");
    setLight((prev) => !prev);
  }

  function handleLogout() {
    localStorage.removeItem("admin");
    navigate("/");
  }

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      {/* الشعار */}
      <Link to="/" className="logo">
        <span className="logo-icon">
          <FiCpu />
        </span>

        <div className="logo-text">
          <h1>TechForge</h1>
          <p>Build Beyond Limits</p>
        </div>
      </Link>

      {/* روابط التنقل */}
      <nav className="nav-links">
        <Link to="/">
          <FiHome />
          الرئيسية
        </Link>

        <Link to="/build">
          <FiCpu />
          تركيب
        </Link>

        <Link to="/assembly">
          <FiLayers />
          تجميع
        </Link>

        <Link to="/repair">
          <FiTool />
          الصيانة
        </Link>

        <Link to="/schedule">
          <FiCalendar />
          جدول الحجوزات
        </Link>

        <Link to="/contact">
          <FiPhone />
          تواصل
        </Link>
      </nav>

      {/* شريط البحث */}
      <div className="header-search">
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="ابحث عن 9800X3D أو RTX 5070..."
        />
      </div>

      {/* أزرار الهيدر */}
      <div className="header-actions">
        {/* تغيير الثيم */}
        <button className="theme-btn" onClick={changeTheme}>
          {light ? <FiMoon /> : <FiSun />}
        </button>

        {/* أدوات المشرف */}
        {isAdmin ? (
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              marginRight: "10px",
            }}
          >
            <Link
              to="/admin"
              className="icon-btn"
              title="لوحة التحكم"
            >
              <FiSettings />
            </Link>

            <button
              onClick={handleLogout}
              className="icon-btn"
              title="تسجيل الخروج"
              style={{ color: "#ef4444" }}
            >
              <FiLogOut />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="icon-btn"
            title="دخول المشرف"
          >
            <FiSettings style={{ opacity: 0.3 }} />
          </Link>
        )}
      </div>
    </header>
  );
}

