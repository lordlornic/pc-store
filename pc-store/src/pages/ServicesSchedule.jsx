import React, { useState, useMemo } from "react";
import { FiCalendar, FiInfo, FiAlertTriangle, FiCheckCircle, FiX } from "react-icons/fi";
import "../styles/schedule.css";

function ServicesSchedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);

  const adminBookings = {
    8: 10,  
    10: 5,
    14: 9,
    22: 10,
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
    today.setHours(0, 0, 0, 0); // تصفير الوقت لمقارنة الأيام بدقة تامة

    const diffTime = dateOfSquare.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // الماضي: ما قبل اليوم. 
    const isPast = diffDays < 0;
    
    // الحجز السريع: اليوم الحالي + الـ 3 أيام القادمة (إجمالي 4 أيام يعتبر حجز مستعجل)
    const isClose = diffDays >= 0 && diffDays <= 3; 
    
    const currentBookings = adminBookings[day] || 0;

    let details = {
      isFull: currentBookings >= 10,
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
          
          {/* الهيدر حق المربع */}
          <div className="day-card-header">
            {/* يمين: الميلادي والهجري */}
            <div className="date-right">
              <span className="day-number">{d}</span>
              <span className="hijri-date">{hijriDate}</span>
            </div>

            {/* يسار: العرض واسم اليوم */}
            <div className="day-left">
              {details.offer && !details.isFull && !details.isPast && (
                <span className="offer-badge">٪ عرض</span>
              )}
              <span className="inner-day-name">{dayName}</span>
            </div>
          </div>
          
          {/* ختم "محجوز" المحسن */}
          {details.isFull && <div className="full-stamp">محجوز</div>}
          
          {/* مؤشر الحجوزات والزر أسفل المربع */}
          {!details.isFull && !details.isPast && (
            <div className="day-card-bottom">
              <div className="bookings-progress">
                <div className="progress-bar" style={{width: `${(details.bookingsCount / 10) * 100}%`}}></div>
                <div className="progress-text">
                  <span>10</span> {/* اليمين: الحد الأقصى */}
                  <span>{details.bookingsCount}</span> {/* اليسار: المحجوز */}
                </div>
              </div>

              {/* زر الحجز المباشر من المربع */}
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
        <p>الحد الأقصى 10 حجوزات يومياً لضمان جودة وسرعة الخدمة.</p>
      </div>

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

              {/* رسالة الحجز السريع المحسنة */}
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
                <span>الحجوزات الحالية: <strong>{selectedDay.bookingsCount} من 10</strong></span>
              </div>
            </div>

            <button className="book-now-btn">متابعة تأكيد الحجز 📅</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ServicesSchedule;