import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiInfo, FiAlertTriangle, FiCheckCircle, FiX } from "react-icons/fi";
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
        <div key={d} className={`calendar-day ${statusClass} ${details.offer ? 'has-offer' : ''}`}>

          <div className="day-card-header">
            <div className="date-right">
              <span className="day-number">{d}</span>
              <span className="hijri-date">{hijriDate}</span>
            </div>

            <div className="day-left">
              {details.offer && !details.isFull && !details.isPast && (
                <span className="offer-badge">٪ عرض</span>
              )}
              <span className="inner-day-name">{dayName}</span>
            </div>
          </div>

          {details.isFull && <div className="full-stamp">محجوز</div>}

          {!details.isFull && !details.isPast && (
            <div className="day-card-bottom">
              <div className="bookings-progress">
                <div className="progress-bar" style={{width: `${(details.bookingsCount / 5) * 100}%`}}></div>
                <div className="progress-text">
                  <span>5</span>
                  <span>{details.bookingsCount}</span>
                </div>
              </div>

              <button
                className={`in-card-btn ${details.isClose ? 'quick-book' : 'normal-book'}`}
                onClick={() => setSelectedDay({ day: d, dayName, hijriDate, ...details })}
              >
                {details.isClose ? "حجز سريع ⚡" : "حجز الموعد"}
              </button>
            </div>
          )}
        </div>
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

      <div className="detail-card urgent-card" role="status">
        <FiInfo />
        <span>هذا الجدول للمعاينة فقط؛ المواعيد والأعداد المعروضة تجريبية، ولا يتم تسجيل حجز فعلي أو تحصيل أي مبلغ.</span>
      </div>

      <div className="detail-card info-card" aria-label="ملخص الطلب">
        <div>
          <strong>ملخص طلبك</strong>
          <p>{items.length ? items.map((service) => service.title).join("، ") : "لم تختر خدمات بعد"}</p>
          <p>المدينة: {selectedCity?.name || "لم تُحدد"} · الخدمات: {servicesTotal} ريال · النقل: {selectedCity ? `${selectedCity.shipping} ريال` : "يُحدد بعد اختيار المدينة"}</p>
        </div>
      </div>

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
            <button className="close-modal-btn" onClick={() => setSelectedDay(null)}><FiX /></button>

            <h3>
              {selectedDay.dayName}، {selectedDay.day} {monthNames[currentDate.getMonth()]}
              <span className="modal-hijri"> ({selectedDay.hijriDate})</span>
            </h3>

            <div className="modal-content-details">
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
              الحجز الفعلي غير متاح حاليًا
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ServicesSchedule;

