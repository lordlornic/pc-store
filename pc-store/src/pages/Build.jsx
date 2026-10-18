import React from "react";
import { Link } from "react-router-dom";
import CitySelector from "../components/CitySelector";
import { cities } from "../data/cities";
import { buildServices, buildCategories, bundleOffers } from "../data/buildServices";
import { useServiceOrder } from "../context/useServiceOrder";
import { getServiceImage } from "../data/serviceImages";
import "../styles/build.css";

function BuildBackground() {
  const icons = Array.from({ length: 40 });

  return (
    <div className="build-bg-pattern" aria-hidden="true">
      {icons.map((_, index) => (
        <svg
          key={index}
          className="build-bg-icon"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
        >
          {index % 4 === 0 ? (
            <>
              <rect x="7" y="7" width="10" height="10" rx="1.5" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.4" />
              <path d="M9 2v3m4-3v3m4-3v3M9 19v3m4-3v3m4-3v3M2 9h3m-3 4h3m-3 4h3m14-7h3m-3 4h3m-3 4h3" stroke="var(--decor-border)" strokeWidth="1.3" strokeLinecap="round" />
            </>
          ) : index % 4 === 1 ? (
            <path d="M15.5 3.2a5 5 0 00-6.3 6.3L3 15.7a2.2 2.2 0 003.1 3.1l6.2-6.2a5 5 0 006.3-6.3l-3 3-3.2-3.2 3.1-2.9z" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.4" strokeLinejoin="round" />
          ) : index % 4 === 2 ? (
            <>
              <circle cx="12" cy="12" r="8.4" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.3" />
              <circle cx="12" cy="12" r="2" fill="var(--decor-border)" />
              <path d="M12 4a4 4 0 013 5l-3 3-3-3a4 4 0 013-5zm8 8a4 4 0 01-5 3l-3-3 3-3a4 4 0 015 3zm-8 8a4 4 0 01-3-5l3-3 3 3a4 4 0 01-3 5zM4 12a4 4 0 015-3l3 3-3 3a4 4 0 01-5-3z" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1" />
            </>
          ) : (
            <>
              <rect x="4" y="6" width="16" height="12" rx="2" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.3" />
              <circle cx="9" cy="12" r="3" fill="none" stroke="var(--decor-border)" strokeWidth="1.2" />
              <path d="M15 10h2m-2 4h2M7 18v2m5-2v2m5-2v2" stroke="var(--decor-border)" strokeWidth="1.2" strokeLinecap="round" />
            </>
          )}
        </svg>
      ))}
    </div>
  );
}

function Build() {
  const { city, setCity, items: selectedServices, toggleService, removeService, priceOverrides } = useServiceOrder();
  const [activeCategory, setActiveCategory] = React.useState(buildCategories[0].id);

  const selectedCity = cities.find((item) => item.name === city);

  // نتحقق هل عندنا عرض مفعّل حاليًا (مثلاً مبرد مائي مختار)
  const availableBundle = bundleOffers.find((bundle) =>
    bundle.requiredServiceIds.every((id) =>
      selectedServices.some((service) => service.source === "build" && service.id === id)
    )
  );
  const activeBundle = availableBundle && selectedServices.some(
    (service) => service.source === availableBundle.addOnSource && service.id === availableBundle.addOnServiceId
  ) ? availableBundle : null;

  const servicesTotal = selectedServices.reduce(
    (total, service) => total + service.price,
    0
  );

  const bundleDiscount = activeBundle
    ? activeBundle.addOnPrice - Number(priceOverrides?.[`repair:${activeBundle.addOnServiceId}`] ?? activeBundle.originalAddOnPrice)
    : 0;

  const shippingPrice = selectedCity ? selectedCity.shipping : 0;
  const totalPrice = servicesTotal + shippingPrice + bundleDiscount;

  const visibleServices = buildServices
    .filter((service) => service.category === activeCategory)
    .map((service) => ({
      ...service,
      price: Number(priceOverrides?.[`build:${service.id}`] ?? service.price),
    }));

  return (
    <section className="build-page">
      <BuildBackground />

      <div className="build-container">
        <header className="build-header">
          <h1>خدمات التركيب</h1>
          <p>
            عندك قطعة وتبي تركيبها؟ اختر القطع اللي تحتاج تركيبها ونضيفها
            كلها لنفس الطلب.
          </p>
        </header>

        <div className="build-city-box">
          <CitySelector value={city} onChange={setCity} />
        </div>

        <div className="build-layout">
          <main className="build-services">
            <div className="build-category-tabs">
              {buildCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`build-category-tab ${
                    activeCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>

            <div className="build-services-grid">
              {visibleServices.map((service) => {
                const isSelected = selectedServices.some(
                  (item) => item.key === `build:${service.id}`
                );

                return (
                  <article
                    key={service.id}
                    className={`build-service-card ${
                      isSelected ? "selected" : ""
                    }`}
                  >
                    <div className="service-photo">
                      <img
                        src={getServiceImage("build", service.id)}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="service-photo-label">تركيب وتجميع</span>
                    </div>

                    <div className="build-service-top">
                      <div className="build-service-icon">🔩</div>
                    </div>

                    <div className="build-service-content">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>

                      {service.bundle && (
                        <div className="bundle-note">
                          {service.bundle.note}
                        </div>
                      )}
                    </div>

                    <div className="build-service-bottom">
                      <strong>{service.price} ريال</strong>

                      <button
                        type="button"
                        className={`build-add-btn ${
                          isSelected ? "added" : ""
                        }`}
                        onClick={() => toggleService(service, "build")}
                      >
                        {isSelected ? "✓ تمت الإضافة" : "+ إضافة"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {availableBundle && (
              <div className="build-bundle-banner">
                {activeBundle ? (
                  <>🎁 تم تطبيق العرض: {activeBundle.addOnTitle} بسعر {activeBundle.addOnPrice} ريال.</>
                ) : (
                  <>🎁 أضف {availableBundle.addOnTitle} من <Link to="/repair">صفحة الصيانة</Link> بسعر {availableBundle.addOnPrice} ريال بدل {availableBundle.originalAddOnPrice} ريال عند اختيار المبرد المائي.</>
                )}
              </div>
            )}
          </main>

          <aside className="build-summary">
            <div className="summary-header">
              <div>
                <h2>طلبك</h2>
                <span>{selectedServices.length} خدمات</span>
              </div>
              <div className="summary-cart-icon">🛒</div>
            </div>

            {selectedServices.length === 0 ? (
              <div className="empty-summary">
                <div className="empty-summary-icon">🛒</div>
                <p>لم تضف أي خدمة بعد</p>
                <span>اختر القطع اللي تحتاج تركيبها</span>
              </div>
            ) : (
              <div className="summary-services">
                {selectedServices.map((service) => (
                  <div className="summary-service" key={service.key}>
                    <span>{service.title}</span>
                    <span>
                      <strong>{service.price} ريال</strong>
                      <button type="button" aria-label={`حذف ${service.title}`} onClick={() => removeService(service.key)}>×</button>
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="summary-divider" />

            <div className="summary-row">
              <span>الخدمات</span>
              <strong>{servicesTotal} ريال</strong>
            </div>

            {activeBundle && (
              <div className="summary-row bundle-row">
                <span>خصم العرض</span>
                <strong>{bundleDiscount} ريال</strong>
              </div>
            )}

            <div className="summary-row">
              <span>
                {selectedCity?.type === "local"
                  ? "الاستلام المحلي"
                  : "النقل والشحن"}
              </span>
              <strong>
                {selectedCity
                  ? shippingPrice === 0
                    ? "مجاني"
                    : `${shippingPrice} ريال`
                  : "اختر المدينة"}
              </strong>
            </div>

            <div className="summary-total">
              <span>الإجمالي</span>
              <strong>{selectedCity ? `${totalPrice} ريال` : "--"}</strong>
            </div>

            {selectedServices.length > 0 && selectedCity ? (
              <Link to="/schedule" className="build-continue-btn">
                متابعة واختيار الموعد
                <span>📅</span>
              </Link>
            ) : (
              <button
                type="button"
                className="build-continue-btn disabled"
                disabled
              >
                اختر المدينة والقطع أولاً
              </button>
            )}

            <p className="build-summary-note">
              يمكنك تعديل طلبك قبل تأكيد الحجز.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Build;

