import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiInfo, FiAlertTriangle, FiCheckCircle, FiX, FiMapPin, FiPackage, FiTruck } from "react-icons/fi";
import { cities } from "../data/cities";
import { useServiceOrder } from "../context/useServiceOrder";
import "../styles/schedule.css";

function ServicesSchedule() {
  const { city, items } = useServiceOrder();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);
  const selectedCity = cities.find((item) => item.name === city);
  const servicesTotal = items.reduce((total, service) => total + service.price, 0);

  const adminBookings = {
    8: 4,
    10: 2,
    14: 3,
    22: 5,
  };

  const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const weekDays = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

  const { daysInMonth, firstDayOfMonth } = useMemo(() => {
    return {
      daysInMonth: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate(),
      firstDayOfMonth: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
    };
  }, [currentDate]);

  const getHijriDate = (day, month, year) => {
    const date = new Date(year, month, day);
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      day: 'numeric',
      month: 'short'
    }).format(date);
  };

  const checkDayDetails = (day) => {
    const dateOfSquare = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffTime = dateOfSquare.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const isPast = diffDays < 0;
    const isClose = diffDays >= 0 && diffDays <= 3;

    const currentBookings = adminBookings[day] || 0;

    let details = {
      isFull: currentBookings >= 5,
      bookingsCount: currentBookings,
      isPast: isPast,
      isClose: isClose,
      offer: null,
      urgentFee: isClose,
      recommended: "يُفضل طلب خدمة الكيبل مانجمنت وتغيير المعجون."
    };

    if (day === 17) {
      details.offer = "🔥 خصم 15% على جميع الخدمات اليوم!";
    }

    return details;
  };

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const prevMonth = () => {
    const today = new Date();
    if (currentDate.getFullYear() > today.getFullYear() || (currentDate.getFullYear() === today.getFullYear() && currentDate.getMonth() > today.getMonth())) {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    }
  };

  const renderCalendar = () => {
    const days = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const details = checkDayDetails(d);
      const statusClass = details.isFull ? "full" : details.isPast ? "past" : "available";
      const dayIndex = new Date(currentDate.getFullYear(), currentDate.getMonth(), d).getDay();
      const dayName = weekDays[dayIndex];
      const hijriDate = getHijriDate(d, currentDate.getMonth(), currentDate.getFullYear());

      days.push(
        <button
          key={d}
          type="button"
          className={`calendar-day ${statusClass} ${details.offer ? 'has-offer' : ''}`}
          onClick={() => setSelectedDay({ day: d, dayName, hijriDate, ...details })}
          disabled={details.isFull || details.isPast}
          aria-pressed={selectedDay?.day === d}
          aria-label={`${dayName} ${d} ${monthNames[currentDate.getMonth()]}، ${details.isFull ? "محجوز" : details.isPast ? "انتهى" : "متاح للمعاينة"}`}
        >

          <span className="day-card-header">
            <span className="date-right">
              <span className="day-number">{d}</span>
              <span className="hijri-date">{hijriDate}</span>
            </span>

            <span className="day-left">
              {details.offer && !details.isFull && !details.isPast && (
                <span className="offer-badge">٪ عرض</span>
              )}
              <span className="inner-day-name">{dayName}</span>
            </span>
          </span>

          {details.isFull && <span className="full-stamp">محجوز</span>}

          {!details.isFull && !details.isPast && (
            <span className="day-card-bottom">
              <span className="bookings-progress">
                <span className="progress-bar" style={{width: `${(details.bookingsCount / 5) * 100}%`}}></span>
                <span className="progress-text">
                  <span>5</span>
                  <span>{details.bookingsCount}</span>
                </span>
              </span>

              <span className={`in-card-btn ${details.isClose ? 'quick-book' : 'normal-book'}`}>
                {details.isClose ? "حجز سريع ⚡" : "حجز الموعد"}
              </span>
            </span>
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <section className="schedule-page">
      <div className="schedule-header">
        <h1><FiCalendar /> جدول الخدمات والحجوزات</h1>
        <p>الحد الأقصى 5 حجوزات يومياً لضمان جودة وسرعة الخدمة.</p>
      </div>

      <div className="schedule-notice" role="status">
        <span className="schedule-notice-icon"><FiInfo /></span>
        <div><strong>معاينة الجدول</strong><p>الأيام والأعداد هنا تجريبية؛ لا يتم تسجيل موعد أو تحصيل أي مبلغ.</p></div>
        <span className="schedule-demo-badge">تجريبي</span>
      </div>

      <section className="schedule-order-summary" aria-label="ملخص الطلب">
        <div className="schedule-order-heading">
          <span className="schedule-order-icon"><FiPackage /></span>
          <div><h2>ملخص طلبك</h2><p>{items.length ? `${items.length} خدمات مختارة` : "أضف خدمة لتظهر تفاصيل طلبك هنا"}</p></div>
        </div>
        {items.length > 0 ? (
          <>
            <div className="schedule-service-list">{items.map((service) => <span key={service.key}>{service.title}</span>)}</div>
            <div className="schedule-order-facts">
              <div><FiMapPin /><span>المدينة</span><strong>{selectedCity?.name || "لم تُحدد"}</strong></div>
              <div><FiTruck /><span>النقل والشحن</span><strong>{selectedCity ? (selectedCity.shipping === 0 ? "مجاني" : `${selectedCity.shipping} ريال`) : "يُحدد بعد اختيار المدينة"}</strong></div>
              <div className="schedule-order-total"><span>الخدمات</span><strong>{servicesTotal} ريال</strong></div>
            </div>
            {!city && <p className="schedule-city-reminder">اختر مدينتك من صفحة الخدمة لعرض طريقة الاستلام ورسوم النقل.</p>}
          </>
        ) : (
          <div className="schedule-empty-order"><p>ما فيه خدمات محددة حتى الآن.</p><Link to="/build">اختر خدمة تركيب</Link><Link to="/repair">اختر خدمة صيانة</Link></div>
        )}
        {items.length > 0 && city && <Link to="/checkout" className="schedule-checkout-link">مراجعة تفاصيل العمل والدفع <span>←</span></Link>}
      </section>

      {items.length > 0 && city && (
        <Link to="/checkout" className="schedule-checkout-link">
          مراجعة تفاصيل العمل والدفع <span>←</span>
        </Link>
      )}

      <div className="calendar-container">
        <div className="calendar-controls">
          <button onClick={prevMonth} className="month-btn">الشهر السابق</button>
          <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
          <button onClick={nextMonth} className="month-btn">الشهر التالي</button>
        </div>

        <div className="calendar-grid">
          {renderCalendar()}
        </div>
      </div>

      {selectedDay && (
        <div className="day-modal-overlay" onClick={() => setSelectedDay(null)}>
          <div className="day-modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal-btn" aria-label="إغلاق تفاصيل اليوم" onClick={() => setSelectedDay(null)}><FiX /></button>

            <h3>
              {selectedDay.dayName}، {selectedDay.day} {monthNames[currentDate.getMonth()]}
              <span className="modal-hijri"> ({selectedDay.hijriDate})</span>
            </h3>

            <div className="modal-content-details">
              <div className="schedule-modal-demo"><FiInfo /><span>تفاصيل هذا اليوم للمعاينة فقط، ولا يتم تأكيد موعد.</span></div>
              {selectedDay.offer && (
                <div className="detail-card offer-card">
                  <FiCheckCircle /> {selectedDay.offer}
                </div>
              )}

              {selectedDay.urgentFee && (
                <div className="detail-card urgent-card">
                  <FiAlertTriangle />
                  <div>
                    <strong>حجز سريع ⚡</strong>
                    <p style={{marginTop: "5px", fontSize: "12px", opacity: 0.9}}>
                      نظراً لطلب الموعد خلال الأيام الثلاثة القادمة، قد يتم إضافة رسوم استعجال بسيطة لضمان تلبيته وتجهيز القطع بشكل فوري.
                    </p>
                  </div>
                </div>
              )}

              <div className="detail-card info-card">
                <FiInfo /> <strong>نصيحة اليوم:</strong> {selectedDay.recommended}
              </div>

              <div className="booking-status">
                <span>الحجوزات الحالية: <strong>{selectedDay.bookingsCount} من 5</strong></span>
              </div>
            </div>

            <button className="book-now-btn" type="button" disabled>
              الموعد للمعاينة — الحجز غير متاح حاليًا
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ServicesSchedule;

