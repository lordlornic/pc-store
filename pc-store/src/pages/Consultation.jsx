import React, { useState } from "react";
import { FiCpu, FiMessageCircle, FiCheckCircle, FiSend } from "react-icons/fi";
import "../styles/consultation.css";

function ConsultationBackground() {
  return (
    <div className="consultation-bg-pattern" aria-hidden="true">
      {Array.from({ length: 48 }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" className="consultation-bg-icon" fill="none">
          {index % 3 === 0 ? (
            <>
              <path d="M8 10a4 4 0 118 0c0 1.7-.9 2.6-1.7 3.6-.5.6-.8 1.1-.8 1.9h-3c0-.8-.3-1.3-.8-1.9C8.9 12.6 8 11.7 8 10z" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.25" />
              <path d="M10 18h4m-3 2h2M12 2V.8M4.9 3.9l-.8-.8m14.2.8.8-.8M3 10H1.8m20.4 0H21" stroke="var(--decor-border)" strokeWidth="1.2" strokeLinecap="round" />
            </>
          ) : index % 3 === 1 ? (
            <>
              <path d="M6.2 16.8a3.4 3.4 0 01-.1-6.8 5.9 5.9 0 0111.5-1.2 4 4 0 01.2 8z" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.3" />
              <path d="M9 16.7v2.1m3-2.1v3.7m3-3.7v2.1" stroke="var(--decor-border)" strokeWidth="1.1" strokeLinecap="round" />
              <circle cx="9" cy="19.7" r=".7" fill="var(--decor-border)"/><circle cx="12" cy="21.3" r=".7" fill="var(--decor-border)"/><circle cx="15" cy="19.7" r=".7" fill="var(--decor-border)"/>
            </>
          ) : (
            <>
              <path d="M4 5h5v5H4zm11 9h5v5h-5zM9 7.5h3.5a3 3 0 013 3V14" fill="var(--decor-fill)" stroke="var(--decor-border)" strokeWidth="1.25" strokeLinejoin="round" />
              <circle cx="6.5" cy="7.5" r=".7" fill="var(--decor-border)"/><circle cx="17.5" cy="16.5" r=".7" fill="var(--decor-border)"/>
            </>
          )}
        </svg>
      ))}
    </div>
  );
}

export default function Consultation() {
  const [formData, setFormData] = useState({
    name: "",
    budget: "",
    usage: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="consultation-page">
      <ConsultationBackground />
      <section className="consultation-hero">
        <div className="consultation-hero-icon">
          <FiCpu />
        </div>

        <span className="consultation-badge">
          استشارة تقنية مجانية
        </span>

        <h1>
          خلنا نبني جهازك
          <span> بالشكل الصحيح</span>
        </h1>

        <p>
          محتار في اختيار القطع؟ عطنا ميزانيتك واستخدامك،
          ونساعدك تختار التجميعة المناسبة بدون دفع مبالغ على قطع ما تحتاجها.
        </p>
      </section>

      <section className="consultation-content">
        <div className="consultation-info">
          <div className="info-card">
            <FiMessageCircle />
            <div>
              <h3>استشارة مخصصة</h3>
              <p>
                نفهم احتياجك أولاً ثم نقترح عليك القطع المناسبة.
              </p>
            </div>
          </div>

          <div className="info-card">
            <FiCheckCircle />
            <div>
              <h3>اختيارات متوازنة</h3>
              <p>
                نركز على أفضل أداء مقابل ميزانيتك.
              </p>
            </div>
          </div>

          <div className="info-card">
            <FiCpu />
            <div>
              <h3>خبرة في تجميع الأجهزة</h3>
              <p>
                سواء للألعاب أو العمل أو التصميم أو الاستخدام اليومي.
              </p>
            </div>
          </div>
        </div>

        <div className="consultation-form-card">
          {!sent ? (
            <>
              <div className="form-header">
                <h2>اطلب استشارتك</h2>
                <p>
                  املأ المعلومات التالية وسنتعرف على احتياجك بشكل أفضل.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>الاسم</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="اكتب اسمك"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الميزانية</label>
                  <input
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="مثال: 5000 ريال"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>الاستخدام</label>
                  <select
                    name="usage"
                    value={formData.usage}
                    onChange={handleChange}
                    required
                  >
                    <option value="">اختر الاستخدام</option>
                    <option value="gaming">ألعاب</option>
                    <option value="work">عمل ودراسة</option>
                    <option value="design">تصميم ومونتاج</option>
                    <option value="streaming">بث وتسجيل</option>
                    <option value="mixed">استخدام متنوع</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>وش تحتاج بالضبط؟</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="مثلاً: أبي جهاز ألعاب 2K، أو أبي أطور جهازي الحالي..."
                    rows="5"
                  />
                </div>

                <button type="submit" className="consultation-submit">
                  <FiSend />
                  إرسال طلب الاستشارة
                </button>
              </form>
            </>
          ) : (
            <div className="consultation-success">
              <FiCheckCircle />

              <h2>تم استلام طلبك ✅</h2>

              <p>
                وصلتنا معلوماتك بنجاح.
                سيتم التواصل معك لمناقشة التجميعة المناسبة لك.
              </p>

              <button
                onClick={() => setSent(false)}
                className="consultation-again"
              >
                إرسال طلب آخر
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

