import React, { useState } from "react";
import { FiCpu, FiMessageCircle, FiCheckCircle, FiSend } from "react-icons/fi";
import "../styles/consultation.css";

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