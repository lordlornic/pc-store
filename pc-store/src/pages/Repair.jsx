import React, { useState } from "react";
import { Link } from "react-router-dom";
import CitySelector from "../components/CitySelector";
import { cities } from "../data/cities";
import { repairServices } from "../data/repairServices";
import "../styles/Repair.css";

function Repair() {
  const [city, setCity] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);

  const selectedCity = cities.find(
    (item) => item.name === city
  );

  const toggleService = (service) => {
    setSelectedServices((current) => {
      const exists = current.some(
        (item) => item.id === service.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== service.id
        );
      }

      return [...current, service];
    });
  };

  const servicesTotal = selectedServices.reduce(
    (total, service) => total + service.price,
    0
  );

  const shippingPrice = selectedCity
    ? selectedCity.shipping
    : 0;

  const totalPrice =
    servicesTotal + shippingPrice;

  return (
    <section className="repair-page">
      <div className="repair-container">

        <header className="repair-header">
          <span className="repair-kicker">
            🛠️ TECHFORGE
          </span>

          <h1>خدمات الصيانة</h1>

          <p>
            اختر الخدمات التي يحتاجها جهازك،
            ويمكنك إضافة أكثر من خدمة إلى نفس الطلب.
          </p>
        </header>

        <div className="repair-city-box">
          <CitySelector
            value={city}
            onChange={setCity}
          />
        </div>

        <div className="repair-layout">

          <main className="repair-services">

            <div className="repair-section-heading">
              <h2>اختر خدماتك</h2>

              <p>
                يمكنك إضافة عدة خدمات إلى نفس الطلب.
              </p>
            </div>

            <div className="repair-services-grid">

              {repairServices.map((service) => {
                const isSelected =
                  selectedServices.some(
                    (item) => item.id === service.id
                  );

                return (
                  <article
                    key={service.id}
                    className={`repair-service-card ${
                      isSelected ? "selected" : ""
                    }`}
                  >

                    <div className="repair-service-top">

                      <div className="repair-service-icon">
                        {service.diagnostic
                          ? "🔍"
                          : "🔧"}
                      </div>

                      {service.diagnostic && (
                        <span className="diagnostic-badge">
                          الأكثر فائدة
                        </span>
                      )}

                    </div>

                    <div className="repair-service-content">

                      <h3>
                        {service.title}
                      </h3>

                      <p>
                        {service.description}
                      </p>

                      {service.diagnostic && (
                        <div className="diagnostic-note">
                          رسوم التشخيص 15 ريال،
                          ويتم خصمها بالكامل من قيمة
                          الإصلاح عند الموافقة عليه.
                        </div>
                      )}

                    </div>

                    <div className="repair-service-bottom">

                      <strong>
                        {service.price} ريال
                      </strong>

                      <button
                        type="button"
                        className={`repair-add-btn ${
                          isSelected ? "added" : ""
                        }`}
                        onClick={() =>
                          toggleService(service)
                        }
                      >
                        {isSelected
                          ? "✓ تمت الإضافة"
                          : "+ إضافة"}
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

                <span>
                  {selectedServices.length} خدمات
                </span>
              </div>

              <div className="summary-cart-icon">
                🛒
              </div>

            </div>

            {selectedServices.length === 0 ? (

              <div className="empty-summary">

                <div className="empty-summary-icon">
                  🛒
                </div>

                <p>
                  لم تضف أي خدمة بعد
                </p>

                <span>
                  اختر الخدمات التي يحتاجها جهازك
                </span>

              </div>

            ) : (

              <div className="summary-services">

                {selectedServices.map((service) => (
                  <div
                    className="summary-service"
                    key={service.id}
                  >

                    <span>
                      {service.title}
                    </span>

                    <strong>
                      {service.price} ريال
                    </strong>

                  </div>
                ))}

              </div>
            )}

            <div className="summary-divider" />

            <div className="summary-row">

              <span>
                الخدمات
              </span>

              <strong>
                {servicesTotal} ريال
              </strong>

            </div>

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

              <span>
                الإجمالي
              </span>

              <strong>
                {selectedCity
                  ? `${totalPrice} ريال`
                  : "--"}
              </strong>

            </div>

            {selectedServices.length > 0 &&
            selectedCity ? (

              <Link
                to="/schedule"
                className="repair-continue-btn"
              >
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