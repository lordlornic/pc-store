import { Link } from "react-router-dom";
import { FiArrowLeft, FiShield, FiTruck, FiCpu } from "react-icons/fi";
import "../styles/hero.css";
function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-tag">
          ⚙ TechForge.sa
        </span>

        <h1>
          Build Beyond
          <span> Limits</span>
        </h1>

        <p>
قطع كمبيوتر أصلية، تجميعات احترافية،
وصيانة موثوقة لكل احتياجاتك.
</p>

        <div className="hero-buttons">

          <Link to="/products">
            <button className="primary-btn">
              تسوق الآن
              <FiArrowLeft />
            </button>
          </Link>

          <Link to="/build">
            <button className="secondary-btn">
              ابن تجميعتك
            </button>
          </Link>

        </div>

        <div className="hero-stats">

          <div>
            <FiCpu />
            <span>500+ منتج</span>
          </div>

          <div>
            <FiShield />
            <span>ضمان رسمي</span>
          </div>

          <div>
            <FiTruck />
            <span>شحن سريع</span>
          </div>

        </div>

      </div>

      <div className="hero-image">

  <img
    src="/images/hero-pc.webp"
    alt="Gaming PC"
  />

</div>

    </section>
  );
}

export default Hero;