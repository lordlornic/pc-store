import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiAlertCircle, FiArrowRight, FiRotateCcw, FiSave, FiTag } from "react-icons/fi";
import { buildServices } from "../data/buildServices";
import { repairServices } from "../data/repairServices";
import { useServiceOrder } from "../context/useServiceOrder";
import "../styles/service-prices.css";

const serviceRows = [
  ...buildServices.map((service) => ({ ...service, source: "build", type: "تركيب وتجميع" })),
  ...repairServices.map((service) => ({ ...service, source: "repair", type: "صيانة" })),
];

const filters = [
  { id: "all", title: "كل الخدمات" },
  { id: "build", title: "التركيب والتجميع" },
  { id: "repair", title: "الصيانة" },
];

function ServicePricesAdmin() {
  const { priceOverrides, setServicePrice, resetServicePrice } = useServiceOrder();
  const [activeFilter, setActiveFilter] = useState("all");
  const [drafts, setDrafts] = useState({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setDrafts(Object.fromEntries(
      serviceRows.map((service) => [
        `${service.source}:${service.id}`,
        String(priceOverrides?.[`${service.source}:${service.id}`] ?? service.price),
      ])
    ));
  }, [priceOverrides]);

  const visibleRows = useMemo(
    () => serviceRows.filter((service) => activeFilter === "all" || service.source === activeFilter),
    [activeFilter]
  );

  function savePrice(service) {
    const key = `${service.source}:${service.id}`;
    const value = Number(drafts[key]);
    if (!Number.isFinite(value) || value < 0) {
      setNotice("اكتب سعرًا صحيحًا يساوي صفرًا أو أكثر.");
      return;
    }

    setServicePrice(service.source, service.id, value);
    setNotice(`تم حفظ سعر ${service.title} في هذا المتصفح.`);
  }

  function restorePrice(service) {
    const key = `${service.source}:${service.id}`;
    resetServicePrice(service.source, service.id, service.price);
    setDrafts((current) => ({ ...current, [key]: String(service.price) }));
    setNotice(`تمت استعادة السعر الأصلي لخدمة ${service.title}.`);
  }

  return (
    <section className="service-prices-page">
      <header className="service-prices-header">
        <Link to="/admin" className="service-prices-back"><FiArrowRight /> لوحة الإدارة</Link>
        <span className="service-prices-icon"><FiTag /></span>
        <p className="service-prices-eyebrow">إدارة الخدمات</p>
        <h1>أسعار التركيب والصيانة</h1>
        <p>عدّل السعر الذي يظهر لك في صفحات الخدمات والسلة على هذا المتصفح.</p>
      </header>

      <div className="service-prices-warning" role="note">
        <FiAlertCircle />
        <p>هذه نسخة تجريبية: الأسعار تُحفظ في المتصفح الحالي فقط، ولا تتغير عند العملاء أو على أجهزتهم. نحتاج ربط قاعدة بيانات وصلاحيات مدير في الخادم قبل تفعيل الأسعار العامة.</p>
      </div>

      <nav className="service-prices-filters" aria-label="تصفية الخدمات">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={activeFilter === filter.id ? "active" : ""}
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.title}
          </button>
        ))}
      </nav>

      {notice && <p className="service-prices-status" role="status">{notice}</p>}

      <div className="service-prices-list">
        {visibleRows.map((service) => {
          const key = `${service.source}:${service.id}`;
          const currentPrice = Number(priceOverrides?.[key] ?? service.price);
          const hasOverride = currentPrice !== service.price;

          return (
            <article className="service-price-row" key={key}>
              <div className="service-price-info">
                <span>{service.type}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
              <label className="service-price-input">
                <span>السعر بالريال</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  inputMode="decimal"
                  value={drafts[key] ?? String(currentPrice)}
                  onChange={(event) => setDrafts((current) => ({ ...current, [key]: event.target.value }))}
                  aria-label={`سعر ${service.title} بالريال`}
                />
              </label>
              <div className="service-price-actions">
                <button type="button" className="service-price-save" onClick={() => savePrice(service)}><FiSave /> حفظ</button>
                {hasOverride && <button type="button" className="service-price-reset" onClick={() => restorePrice(service)}><FiRotateCcw /> الأصلي</button>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ServicePricesAdmin;
