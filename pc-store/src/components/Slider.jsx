import { useEffect, useState } from "react";
import "../styles/slider.css";

const slides = [
  {
    title: "RTX 5090 وصلت 🔥",
    text: "أقوى كرت شاشة للألعاب بدقة 4K",
    image: "/images/slider1.webp",
    button: "تسوق الآن"
  },
  {
    title: "خصومات حتى 30%",
    text: "على المعالجات والرامات",
    image: "/images/slider2.webp",
    button: "شاهد العروض"
  },
  {
    title: "ابنِ جهاز أحلامك",
    text: "أفضل تجميعات للألعاب والعمل",
    image: "/images/slider3.webp",
    button: "ابدأ الآن"
  }
];

function Slider() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) => (prev + 1) % slides.length);

    }, 4000);

    return () => clearInterval(timer);

  }, []);

  return (

    <section className="slider">

      <img
        src={slides[current].image}
        alt=""
      />

      <div className="slider-content">

        <h1>{slides[current].title}</h1>

        <p>{slides[current].text}</p>

        <button>
          {slides[current].button}
        </button>

      </div>

    </section>

  );

}

export default Slider;