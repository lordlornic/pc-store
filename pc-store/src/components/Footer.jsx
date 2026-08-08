import React from "react";
import { Link } from "react-router-dom";
import {
  FiCpu,
  FiHome,
  FiShoppingBag,
  FiTool,
  FiCalendar,
  FiMessageCircle,
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowUp,
  FiShield,
  FiChevronLeft
} from "react-icons/fi";
import "../styles/footer.css";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <footer className="tech-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <FiCpu />
            </span>

            <div className="footer-logo-text">
              <h3>TechForge</h3>
              <span>Build Beyond Limits</span>
            </div>
          </Link>

          <p className="footer-desc">
            منصتك المتخصصة في تجميع وصيانة وتجهيز أجهزة الكمبيوتر،
            مع حلول تقنية مصممة لتناسب احتياجك وميزانيتك.
          </p>

          <div className="footer-features">
            <div>
              <FiShield />
              <span>خدمة موثوقة</span>
            </div>

            <div>
              <FiCpu />
              <span>خبرة تقنية</span>
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h4>روابط سريعة</h4>

          <ul>
            <li>
              <Link to="/">
                <FiHome />
                الرئيسية
              </Link>
            </li>

            <li>
              <Link to="/products">
                <FiShoppingBag />
                المتجر والقطع
              </Link>
            </li>

            <li>
              <Link to="/build">
                <FiCpu />
                تركيب الأجهزة
              </Link>
            </li>

            <li>
              <Link to="/repair">
                <FiTool />
                الصيانة
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>الخدمات</h4>

          <ul>
            <li>
              <Link to="/assembly">
                <FiChevronLeft />
                تجميع الكمبيوتر
              </Link>
            </li>

            <li>
              <Link to="/schedule">
                <FiCalendar />
                جدول الحجوزات
              </Link>
            </li>

            <li>
              <Link to="/consultation">
                <FiMessageCircle />
                الاستشارة التقنية
              </Link>
            </li>

            <li>
              <Link to="/contact">
                <FiPhone />
                تواصل معنا
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-column footer-contact">
          <h4>تواصل معنا</h4>

          <ul>
            <li>
              <FiPhone />
              <span>تواصل معنا عبر الموقع</span>
            </li>

            <li>
              <FiMessageCircle />
              <span>الدردشة والاستشارات</span>
            </li>

            <li>
              <FiMapPin />
              <span>المملكة العربية السعودية</span>
            </li>

            <li>
              <FiMail />
              <span>الدعم متاح عبر الموقع</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-middle">
        <div className="footer-middle-content">
          <div>
            <strong>تحتاج مساعدة في اختيار جهازك؟</strong>
            <span>خل خبرتنا تساعدك في اختيار القطع المناسبة.</span>
          </div>

          <Link to="/consultation" className="footer-consult-btn">
            استشرنا الآن
            <FiMessageCircle />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {new Date().getFullYear()} TechForge. جميع الحقوق محفوظة.
          </p>

          <div className="footer-bottom-links">
            <Link to="/privacy">الخصوصية</Link>
            <Link to="/terms">الشروط والأحكام</Link>
          </div>

          <button
            className="footer-top-btn"
            onClick={scrollToTop}
            title="العودة للأعلى"
          >
            <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}