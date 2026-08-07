import React from 'react';
import { Link } from 'react-router-dom';
import { FiCpu, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="footer">

      {/* القسم الأول: الشعار والنبذة */}
      <div className="footer-brand">
        <Link to="/" className="footer-logo">
          <FiCpu className="footer-logo-icon" />

          <div className="footer-logo-text">
            <h3>TechForge</h3>
            <span>Build Beyond Limits</span>
          </div>
        </Link>

        <p className="footer-desc">
          وجهتك الأولى والموثوقة لبناء وتجميع أجهزة الكمبيوتر الاحترافية.
          نقدم لك أفضل القطع، الصيانة، وخدمات الكيبل مانجمنت بأعلى معايير الجودة.
        </p>
      </div>


      {/* القسم الثاني: روابط سريعة */}
      <div className="footer-links">
        <h4>روابط سريعة</h4>

        <ul>
          <li><Link to="/products">المتجر والقطع</Link></li>
          <li><Link to="/build">بناء وتجميع</Link></li>
          <li><Link to="/repair">خدمات الصيانة</Link></li>
          <li><Link to="/orders">تتبع طلباتي</Link></li>
        </ul>
      </div>


      {/* القسم الثالث: تواصل معنا */}
      <div className="footer-contact">
        <h4>تواصل معنا</h4>

        <ul>
          <li>
            <FiMapPin className="contact-icon" />
            السعودية، خميس مشيط
          </li>

          <li>
            <FiPhone className="contact-icon" />
            +966 50 000 0000
          </li>

          <li>
            <FiMail className="contact-icon" />
            support@techforge.sa
          </li>
        </ul>
      </div>


      {/* القسم الرابع: السوشيال ميديا */}
      <div className="footer-social">
        <h4>تابعنا</h4>

        <p>
          تابع آخر المنتجات والعروض والتحديثات.
        </p>
      </div>


      {/* شريط الحقوق السفلي */}
      <div className="footer-bottom">
        <p>
          © 2026 TechForge.sa - جميع الحقوق محفوظة.
        </p>
      </div>

    </footer>
  );
}

export default Footer;