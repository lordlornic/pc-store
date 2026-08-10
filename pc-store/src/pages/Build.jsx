import React from 'react';
import '../styles/build.css';

export default function Build() {
  return (
    <div className="build-page-wrapper">
      {/* الزخارف الجانبية المتعرجة */}
      <div className="side-decoration right-wave"></div>
      <div className="side-decoration left-wave"></div>

      <div className="build-page-container">
        {/* رأس الصفحة */}
        <div className="build-header">
          <h2>خدمات البناء والتركيب</h2>
          <p>احترافية في التعامل مع القطع، دقة في التركيب، ولمسة هندسية تبرز فخامة جهازك.</p>
        </div>

        {/* الخانات الأربع (أعرض وتغطي الصفحة بشكل أنيق) */}
        <div className="build-main-grid">
          
          {/* 1. تركيب القطع */}
          <div className="build-feature-card">
            <div className="card-image">
              <img src="/images/build-setup.jpg" alt="تركيب قطع الكمبيوتر" />
            </div>
            <div className="card-content">
              <h3>تركيب القطع الأساسية</h3>
              <ul className="service-details">
                <li><i className="fa-solid fa-microchip theme-icon"></i> تركيب المعالج (CPU) بحذر تام.</li>
                <li><i className="fa-solid fa-memory theme-icon"></i> تثبيت اللوحة الأم وتوصيل الطاقات.</li>
                <li><i className="fa-solid fa-plug theme-icon"></i> تركيب كرت الشاشة والرامات بدقة.</li>
              </ul>
              <button className="book-btn">احجز الخدمة</button>
            </div>
          </div>

          {/* 2. تركيب المبردات */}
          <div className="build-feature-card">
            <div className="card-image">
              <img src="/images/cooler-setup.jpg" alt="تركيب مبردات مائية" />
            </div>
            <div className="card-content">
              <h3>تركيب المبردات (AIO & Air)</h3>
              <ul className="service-details">
                <li><i className="fa-solid fa-snowflake theme-icon"></i> تركيب المبردات المائية والهوائية.</li>
                <li><i className="fa-solid fa-droplet theme-icon"></i> توزيع المعجون الحراري باحترافية.</li>
                <li><i className="fa-solid fa-fan theme-icon"></i> توجيه المراوح لأفضل تدفق هواء.</li>
              </ul>
              <button className="book-btn">احجز الخدمة</button>
            </div>
          </div>

          {/* 3. الإكسسوارات */}
          <div className="build-feature-card">
            <div className="card-image">
              <img src="/images/rgb-setup.jpg" alt="تركيب إكسسوارات" />
            </div>
            <div className="card-content">
              <h3>إكسسوارات وإنارة RGB</h3>
              <ul className="service-details">
                <li><i className="fa-solid fa-lightbulb theme-icon"></i> تركيب كابلات Strimer المضيئة.</li>
                <li><i className="fa-solid fa-wand-magic-sparkles theme-icon"></i> تثبيت أشرطة LED ومراوح إضافية.</li>
                <li><i className="fa-solid fa-bolt theme-icon"></i> ربط المتحكمات (Hubs) ومزامنة الألوان.</li>
              </ul>
              <button className="book-btn">احجز الخدمة</button>
            </div>
          </div>

          {/* 4. الكيبل مانجمنت */}
          <div className="build-feature-card">
            <div className="card-image">
              <img src="/images/cable-management.jpg" alt="ترتيب الكابلات" />
            </div>
            <div className="card-content">
              <h3>ترتيب الكابلات (Cable Management)</h3>
              <ul className="service-details">
                <li><i className="fa-solid fa-network-wired theme-icon"></i> إخفاء الأسلاك بشكل هندسي نظيف.</li>
                <li><i className="fa-solid fa-server theme-icon"></i> ترتيب خلفية الكيس لسهولة الصيانة.</li>
                <li><i className="fa-solid fa-check-double theme-icon"></i> تحسين المظهر العام وتدفق الهواء.</li>
              </ul>
              <button className="book-btn">احجز الخدمة</button>
            </div>
          </div>

        </div>

        {/* قسم الأكثر طلباً */}
        <div className="bestsellers-section">
          <h2 className="section-title">الأكثر طلباً من عملائنا</h2>
          <div className="bestsellers-grid">
            
            <div className="bestseller-box">
              <div className="box-info">
                <span className="badge">الخدمة الشاملة</span>
                <h3>بناء جهاز كامل + Cable Management</h3>
                <p>الخدمة الأكثر مبيعاً! نركب لك الجهاز من الصفر مع ترتيب كابلات احترافي يضمن لك شكل خرافي وأداء مستقر.</p>
                <button className="book-btn outline">احجز الخدمة</button>
              </div>
            </div>

            <div className="bestseller-box">
              <div className="box-info">
                <span className="badge">ترقية الأداء</span>
                <h3>تركيب مبرد مائي + تغيير معجون</h3>
                <p>تخلص من الحرارة العالية! نركب لك المبرد المائي الجديد مع تنظيف المعالج ووضع معجون حراري أصلي.</p>
                <button className="book-btn outline">احجز الخدمة</button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}