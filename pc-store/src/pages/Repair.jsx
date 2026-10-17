import React from "react";
import { Link } from "react-router-dom";
import CitySelector from "../components/CitySelector";
import { cities } from "../data/cities";
import { repairServices, repairCategories } from "../data/repairServices";
import { bundleOffers } from "../data/buildServices";
import { useServiceOrder } from "../context/useServiceOrder";
import { getServiceImage, getServiceImageSet } from "../data/serviceImages";
import "../styles/repair.css";

function RepairBackground() {
  const icons = Array.from({ length: 40 });

  return (
    <div className="repair-bg-pattern" aria-hidden="true">
      {icons.map((_, index) => (
        <svg
          key={index}
          className="repair-bg-icon"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
        >
          {index % 3 === 0 ? (
            <>
              <path
                d="M9 2.5h6a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z"
                fill="var(--decor-fill)"
                stroke="var(--decor-border)"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M8.4 8.2h7.2l.9 5.1H7.5l.9-5.1z"
                fill="var(--decor-fill)"
                stroke="var(--decor-border)"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <path
                d="M7.6 13.3h8.8L12 21.2 7.6 13.3z"
                fill="var(--decor-fill)"
                stroke="var(--decor-border)"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
            </>
          ) : index % 3 === 1 ? (
            <>
              <rect
                x="9"
                y="9"
                width="6"
                height="6"
                rx="1"
                fill="var(--decor-fill)"
                stroke="var(--decor-border)"
                strokeWidth="1.3"
              />
              <path
                d="M15 2v3M9 2v3M2 9h3M2 15h3M19 9h3M19 15h3M15 19v3M9 19v3"
                stroke="var(--decor-border)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </>
          ) : (
            <path
              d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1M12 8a4 4 0 100 8 4 4 0 000-8z"
              stroke="var(--decor-border)"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      ))}
    </div>
  );
}

function Repair() {
  const { city, setCity, items: selectedServices, toggleService, removeService, priceOverrides } = useServiceOrder();
  const [activeCategory, setActiveCategory] = React.useState(repairCategories[0].id);

  const selectedCity = cities.find((item) => item.name === city);

  const servicesTotal = selectedServices.reduce(
    (total, service) => total + service.price,
    0
  );
  const activeBundle = bundleOffers.find((bundle) =>
    bundle.requiredServiceIds.every((id) =>
      selectedServices.some(
        (service) => service.source === "build" && service.id === id
      )
    ) &&
    selectedServices.some(
      (service) =>
        service.source === bundle.addOnSource &&
        service.id === bundle.addOnServiceId
    )
  );
  const bundleDiscount = activeBundle
    ? activeBundle.addOnPrice - Number(priceOverrides?.[`repair:${activeBundle.addOnServiceId}`] ?? activeBundle.originalAddOnPrice)
    : 0;
  const shippingPrice = selectedCity ? selectedCity.shipping : 0;
  const totalPrice = servicesTotal + shippingPrice + bundleDiscount;

  const visibleServices = repairServices
    .filter((service) => service.category === activeCategory)
    .map((service) => ({
      ...service,
      price: Number(priceOverrides?.[`repair:${service.id}`] ?? service.price),
    }));

  return (
    <section className="repair-page">
      <RepairBackground />

      <div className="repair-container">
        <header className="repair-header">
          <h1>خدمات الصيانة</h1>
          <p>
            اختر الخدمات التي يحتاجها جهازك، ويمكنك إضافة أكثر من خدمة إلى
            نفس الطلب.
          </p>
        </header>

        <div className="repair-city-box">
          <CitySelector value={city} onChange={setCity} />
        </div>

        <div className="repair-layout">
          <main className="repair-services">
            <div className="repair-category-tabs">
              {repairCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  className={`repair-category-tab ${
                    activeCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.title}
                </button>
              ))}
            </div>

            <div className="repair-services-grid">
              {visibleServices.map((service) => {
                const isSelected = selectedServices.some(
                  (item) => item.key === `repair:${service.id}`
                );

                return (
                  <article
                    key={service.id}
                    className={`repair-service-card ${
                      isSelected ? "selected" : ""
                    }`}
                  >
                    <div className="service-photo">
                      <img
                        src={getServiceImage("repair", service.id)}
                        srcSet={getServiceImageSet("repair", service.id)}
                        sizes="(max-width: 380px) 90vw, (max-width: 900px) 46vw, 30vw"
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="service-photo-label">صيانة وفحص</span>
                    </div>

                    <div className="repair-service-top">
                      <div className="repair-service-icon">
                        {service.diagnostic ? "🔍" : "🔧"}
                      </div>

                      {service.diagnostic && (
                        <span className="diagnostic-badge">الأكثر فائدة</span>
                      )}
                    </div>

                    <div className="repair-service-content">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>

                      {service.diagnostic && (
                        <div className="diagnostic-note">
                          رسوم التشخيص 15 ريال، تُخصم عند الموافقة على
                          الإصلاح.
                        </div>
                      )}
                    </div>

                    <div className="repair-service-bottom">
                      <strong>{service.price} ريال</strong>

                      <button
                        type="button"
                        className={`repair-add-btn ${
                          isSelected ? "added" : ""
                        }`}
                        onClick={() => toggleService(service, "repair")}
                      >
                        {isSelected ? "✓ تمت الإضافة" : "+ إضافة"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </main>

          <aside className="repair-summary">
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
                <span>اختر الخدمات التي يحتاجها جهازك</span>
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
              <div className="summary-row">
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
              <Link to="/schedule" className="repair-continue-btn">
                متابعة واختيار الموعد
                <span>📅</span>
              </Link>
            ) : (
              <button
                type="button"
                className="repair-continue-btn disabled"
                disabled
              >
                اختر المدينة والخدمات أولاً
              </button>
            )}

            <p className="repair-summary-note">
              يمكنك تعديل خدماتك قبل تأكيد الطلب.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Repair;
