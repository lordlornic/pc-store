import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>الصفحة غير موجودة</h2>

      <p>
        يبدو أن الرابط الذي أدخلته غير صحيح.
      </p>

      <Link to="/">
        <button>العودة للرئيسية</button>
      </Link>
    </section>
  );
}

export default NotFound;