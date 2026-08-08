import React from 'react';
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Slider from "../components/Slider";
import BackgroundShapes from "../components/BackgroundShapes";
import "../styles/home.css";

function Home() {
return (
  <main className="home-main-wrapper">
    <BackgroundShapes type="home" />

    <Hero />

    <Slider />

      {/* قسم شريط الثقة */}
      <section className="trust-bar">
        <div className="trust-item">🚚 <span>شحن سريع لجميع مناطق المملكة</span></div>
        <div className="trust-item">🛡️ <span>ضمان رسمي على الخدمة والتركيب</span></div>
        <div className="trust-item">💳 <span>دفع آمن وميسر</span></div>
        <div className="trust-item">⭐ <span>احترافية وجودة عالية</span></div>
      </section>

      {/* قسم الأرقام والإحصائيات */}
      <section className="numbers">
        <div className="number-box">
          <h2>ةةة</h2>
          <p>عةةة</p>
        </div>
        <div className="number-box">
          <h2>ةةةةة</h2>
          <p>سسسس </p>
        </div>
        <div className="number-box">
          <h2>24/7</h2>
          <p>دعم فني واستشارات</p>
        </div>
      </section>

      {/* قسم الـ 4 مستطيلات الرئيسية للخدمات (التركيب، التجميع، الصيانة، الاستشارة) */}
      <section className="services-grid-section">
        <h2 className="section-main-title">خدمات TechForge الاحترافية</h2>
        
        <div className="main-services-grid">
          
          {/* 1. تركيب */}
          <div className="main-service-card">
            <div className="service-icon">🔧</div>
            <h3>تركيب</h3>
            <p>تركيب احترافي للمبردات وكروت الشاشة بأعلى معايير الأمان والدقة.</p>
            
            <div className="popular-banner">
              <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=300&q=80" alt="تركيب مبرد مائي" />
              <div className="popular-info">
                <span className="popular-badge">الأكثر طلباً</span>
                <h4>تركيب مبرد مائي</h4>
              </div>
            </div>

            <div className="sub-services-list">
              <Link to="/services/assembly" className="sub-service-tag">⚡ تركيب مبرد مائي</Link>
              <Link to="/services/assembly" className="sub-service-tag">⚡ تركيب كرت شاشة / معالج</Link>
            </div>
          </div>

          {/* 2. تجميع */}
          <div className="main-service-card">
            <div className="service-icon">🖥️</div>
            <h3>تجميع</h3>
            <p>تجميعات مخصصة للألعاب والعمل بأفضل أسعار الأداء مقابل السعر.</p>
            
            <div className="popular-banner">
              <img src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=300&q=80" alt="تجميعة ألعاب" />
              <div className="popular-info">
                <span className="popular-badge">الأكثر طلباً</span>
                <h4>تجميعة ألعاب احترافية</h4>
              </div>
            </div>

            <div className="sub-services-list">
              <Link to="/services/builds" className="sub-service-tag">⚡ تجميعة ألعاب احترافية</Link>
              <Link to="/services/builds" className="sub-service-tag">⚡ تجميعة مونتاج وعمل</Link>
            </div>
          </div>

          {/* 3. صيانة */}
          <div className="main-service-card">
            <div className="service-icon">⚙️</div>
            <h3>صيانة</h3>
            <p>تنظيف شامل، تغيير المعجون الحراري، وحل مشاكل الحرارة والأعطال.</p>
            
            <div className="popular-banner">
              <img src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=300&q=80" alt="صيانة وتنظيف" />
              <div className="popular-info">
                <span className="popular-badge">الأكثر طلباً</span>
                <h4>تنظيف الغبار الشامل</h4>
              </div>
            </div>

            <div className="sub-services-list">
              <Link to="/services/maintenance" className="sub-service-tag">⚡ تنظيف الغبار الشامل</Link>
              <Link to="/services/maintenance" className="sub-service-tag">⚡ تغيير المعجون الحراري</Link>
            </div>
          </div>

          {/* 4. استشارة */}
          <div className="main-service-card">
            <div className="service-icon">💡</div>
            <h3>استشارة</h3>
            <p>استشارات تقنية فورية لاختيار وتوافق القطع المناسبة لاحتياجك وميزانيتك.</p>
            
            <div className="popular-banner">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=300&q=80" alt="استشارة تقنية" />
              <div className="popular-info">
                <span className="popular-badge">الأكثر طلباً</span>
                <h4>استشارة اختيار القطع</h4>
              </div>
            </div>

            <div className="sub-services-list">
              <Link to="/services/consultation" className="sub-service-tag">⚡ استشارة اختيار القطع</Link>
              <Link to="/services/consultation" className="sub-service-tag">⚡ اتصال تشخيص عطل</Link>
            </div>
          </div>

        </div>
      </section>

      {/* قسم الحجز السريع */}
      <section className="build-section">
        <h2>جاهز لتطوير جهازك أو بدء خدمتك؟</h2>
        <p style={{ opacity: 0.75, margin: "15px 0 30px" }}>نوفر لك حلولاً سريعة ومضمونة مع خدمة التوصيل والشحن لجميع مناطق المملكة.</p>
        <Link to="/services">
          <button className="cta-button">تصفح كافة الخدمات 🛠️</button>
        </Link>
      </section>
    </main>
  );
}

export default Home;