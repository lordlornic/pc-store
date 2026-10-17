import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiChevronDown,
  FiCreditCard,
  FiHeart,
  FiMapPin,
  FiPackage,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import CitySelector from "../components/CitySelector";
import { cities } from "../data/cities";
import { buildServices } from "../data/buildServices";
import { useServiceOrder } from "../context/useServiceOrder";
import "../styles/checkout.css";

const coolerSteps = [
  {
    title: "نتواصل معك وننسق الاستلام",
    text: "نراجع طلبك ونتفق معك على طريقة إرسال الجهاز عبر شركة الشحن، أو تسليمه محليًا. لا ترسل الجهاز قبل تأكيد التفاصيل معك.",
  },
  {
    title: "نوثق حالة الجهاز ونفحص التوافق",
    text: "نسجل حالة الجهاز عند وصوله، ونتأكد من توافق المبرد مع المعالج والكيس واللوحة الأم قبل بدء العمل. إذا ظهر عائق أو احتجنا قطعة إضافية، نرجع لك أولًا.",
  },
  {
    title: "نفك المبرد القديم بعناية",
    text: "نفصل الجهاز عن الكهرباء، ثم نفك مجموعة التبريد القديمة بهدوء وننظف بقايا المعجون الحراري عن سطح المعالج.",
  },
  {
    title: "نركب المبرد المائي الجديد",
    text: "نثبت قاعدة المضخة والراديتر والمراوح حسب تعليمات الشركة المصنّعة، ونستخدم المعجون الحراري المناسب عند الحاجة.",
  },
  {
    title: "نوصل الأسلاك ونرتبها",
    text: "نوصل المضخة والمراوح بمنافذها الصحيحة، ونرتب الكيابل لتقليل الفوضى والمحافظة على تدفق الهواء.",
  },
  {
    title: "نشغل الجهاز ونتأكد من عمل التبريد",
    text: "نفحص دوران المضخة والمراوح، ونراقب درجات الحرارة واستقرار التشغيل. نوقف العمل ونتواصل معك إذا ظهرت ملاحظة تحتاج قرارك.",
  },
  {
    title: "نجهز الجهاز للتسليم",
    text: "بعد انتهاء التركيب نوثق نتيجة الفحص، ثم ننسق معك إعادة الجهاز عبر الشحن أو التسليم المحلي.",
  },
];

const paymentMethods = [
  { id: "apple-pay", title: "Apple Pay", detail: "دفع سريع وآمن", icon: "" },
  { id: "cards", title: "مدى / Visa / Mastercard", detail: "بطاقات الدفع", icon: "▤" },
  { id: "tabby", title: "Tabby", detail: "قسّم دفعتك حسب شروط المزوّد", icon: "T" },
  { id: "tamara", title: "Tamara", detail: "خيارات تقسيط حسب شروط المزوّد", icon: "ت" },
];

function Checkout() {
  const { city, setCity, items } = useServiceOrder();
  const [paymentMethod, setPaymentMethod] = useState("");
  const selectedCity = cities.find((item) => item.name === city);
  const servicesTotal = items.reduce((total, item) => total + Number(item.price || 0), 0);
  const shippingPrice = selectedCity?.shipping ?? 0;
  const isLocal = selectedCity?.type === "local";
  const hasCooler = items.some((item) => item.id === "install-liquid-cooler");
  const hasOtherServices = items.some((item) => item.id !== "install-liquid-cooler");

  return (
    <main className="checkout-page">
      <header className="checkout-heading">
        <span className="checkout-kicker"><FiShield /> طلبك واضح ومحفوظ</span>
        <h1>راجع طلبك قبل التأكيد</h1>
        <p>نعرض لك الخدمة وخطوات العمل والتكلفة المتوفرة بكل وضوح.</p>
        <div className="checkout-progress" aria-label="خطوات الطلب">
          <span className="done"><FiCheckCircle /> السلة</span>
          <i />
          <span className="done"><FiCheckCircle /> تفاصيل الخدمة</span>
          <i />
          <span><FiCreditCard /> الدفع</span>
        </div>
      </header>

      <div className="checkout-layout">
        <div className="checkout-main-column">
          <section className="checkout-panel checkout-items-panel">
            <div className="checkout-section-heading">
              <div><span className="checkout-section-icon"><FiPackage /></span><div><h2>خدماتك المختارة</h2><p>راجع الخدمات قبل الانتقال للخطوة التالية.</p></div></div>
              <Link to="/build">تعديل الخدمات</Link>
            </div>

            {items.length ? items.map((item) => {
              const catalogService = buildServices.find((service) => service.id === item.id);
              return (
                <article className="checkout-service" key={item.key || item.id}>
                  <div className="checkout-service-icon">🔧</div>
                  <div className="checkout-service-copy">
                    <h3>{item.title}</h3>
                    <p>{catalogService?.description || item.description || "الخدمة المحددة ضمن طلبك."}</p>
                    {item.id === "install-liquid-cooler" && <span className="service-price-note">السعر أجرة تركيب فقط؛ سعر المبرد نفسه غير مشمول.</span>}
                  </div>
                  <strong className="checkout-service-price">{item.price} ر.س</strong>
                </article>
              );
            }) : (
              <div className="checkout-empty"><p>ما أضفت خدمات للطلب حتى الآن.</p><Link to="/build">اختر خدمة التركيب</Link></div>
            )}
          </section>

          <section className="checkout-panel work-details-panel">
            <div className="checkout-section-heading">
              <div><span className="checkout-section-icon"><FiCheckCircle /></span><div><h2>تفاصيل العمل</h2><p>اضغط على كل خطوة لقراءة ما سنفعله لجهازك.</p></div></div>
            </div>

            {hasCooler ? (
              <div className="work-service-group">
                <div className="work-service-title"><span>تركيب مبرد مائي</span><span>{coolerSteps.length} خطوات</span></div>
                <div className="work-steps">
                  {coolerSteps.map((step, index) => (
                    <details className="work-step" key={step.title} open={index === 0}>
                      <summary><span className="work-step-number">{index + 1}</span><strong>{step.title}</strong><FiChevronDown className="step-chevron" /></summary>
                      <p>{step.text}</p>
                    </details>
                  ))}
                </div>
              </div>
            ) : (
              <div className="work-details-notice"><FiShield /><p>هذه معاينة أولية لتفاصيل تركيب المبرد المائي. تفاصيل بقية الخدمات ستظهر عند تجهيزها.</p></div>
            )}

            {hasOtherServices && <div className="work-details-notice"><FiShield /><p>تفاصيل الخدمات الأخرى في طلبك ستضاف تباعًا. لن نبدأ بأي عمل إضافي غير موضح أو غير موافق عليه.</p></div>}

            {hasCooler && <div className="customer-approval-note"><FiShield /><p><strong>ما فيه تكاليف مفاجئة:</strong> أي قطعة إضافية أو عمل خارج هذه الخطوات نوقف عنده ونتواصل معك لأخذ موافقتك قبل التنفيذ.</p></div>}
          </section>

          <section className="checkout-panel payment-panel">
            <div className="checkout-section-heading">
              <div><span className="checkout-section-icon"><FiCreditCard /></span><div><h2>اختر طريقة الدفع</h2><p>هذه الخيارات للمعاينة فقط، والدفع غير مفعّل حاليًا.</p></div></div>
            </div>
            <div className="payment-options">
              {paymentMethods.map((method) => (
                <label className={`payment-option ${paymentMethod === method.id ? "selected" : ""}`} key={method.id}>
                  <input type="radio" name="payment-method" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} />
                  <span className={`payment-brand brand-${method.id}`} aria-hidden="true">{method.icon}</span>
                  <span className="payment-copy"><strong>{method.title}</strong><small>{method.detail}</small></span>
                  <span className="payment-radio" />
                </label>
              ))}
            </div>
            <p className="payment-demo-note">اختيار طريقة هنا لا يرسل أي بيانات ولا يخصم مبلغًا. سنفعّل الدفع بعد تجهيز بوابة الدفع ومراجعة الأسعار.</p>
          </section>
        </div>

        <aside className="checkout-side-column">
          <section className="checkout-panel order-summary-panel">
            <div className="checkout-section-heading"><div><span className="checkout-section-icon"><FiMapPin /></span><div><h2>الاستلام والتوصيل</h2><p>اختر مدينتك لعرض الرسوم الحالية.</p></div></div></div>
            <CitySelector value={city} onChange={setCity} />
            {selectedCity && <div className="delivery-method"><span className="delivery-icon">{isLocal ? <FiMapPin /> : <FiTruck />}</span><p><strong>{isLocal ? "تسليم محلي" : "استلام وإعادة عبر الشحن"}</strong><small>{isLocal ? "نتفق معك على طريقة التسليم في مدينتك." : "نتواصل معك لتنسيق إرسال الجهاز وإعادته."}</small></p></div>}

            <div className="order-prices">
              <div><span>الخدمات</span><strong>{servicesTotal} ر.س</strong></div>
              <div><span>النقل والشحن</span><strong>{selectedCity ? (shippingPrice === 0 ? "مجاني" : `${shippingPrice} ر.س`) : "يُحدد بعد اختيار المدينة"}</strong></div>
              <div className="order-total"><span>الإجمالي الحالي</span><strong>{selectedCity ? `${servicesTotal + shippingPrice} ر.س` : `${servicesTotal} ر.س + الشحن`}</strong></div>
            </div>
            <button type="button" className="checkout-confirm-btn" disabled>تأكيد الطلب والدفع غير متاحين الآن</button>
            <p className="checkout-status-note"><FiShield /> طلبك الآن معاينة فقط؛ لا يوجد حجز أو خصم مالي.</p>
          </section>

          <section className="checkout-thanks">
            <span className="thanks-heart"><FiHeart /></span>
            <h2>شكرًا من القلب لاختيارك TechForge</h2>
            <p>ثقتك تعني لنا الكثير. جهازك أمانة نهتم بها، ونحرص أن تكون كل خطوة واضحة لك من البداية.</p>
            <strong>Build Beyond Limits</strong>
          </section>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;

