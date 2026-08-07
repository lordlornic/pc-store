import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiLogIn, FiCpu } from "react-icons/fi";
import "../styles/auth.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // جلب المستخدمين المسجلين مسبقاً من التخزين المحلي
    const users = JSON.parse(localStorage.getItem("techforge_users")) || [];
    const validUser = users.find((u) => u.email === email && u.password === password);

    if (validUser) {
      // حفظ المستخدم الحالي في الجلسة
      localStorage.setItem("techforge_current_user", JSON.stringify(validUser));
      alert(`أهلاً بك مجدداً، ${validUser.name}!`);
      navigate("/"); // توجيه للرئيسية
      window.location.reload(); // تحديث الصفحة لتحديث الهيدر
    } else {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <FiCpu />
          <h2>TechForge</h2>
          <p>تسجيل الدخول إلى حسابك</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleLogin} className="auth-form">
          <div className="input-group">
            <FiMail className="input-icon" />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <FiLock className="input-icon" />
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            <FiLogIn /> دخول
          </button>
        </form>

        <div className="auth-footer">
          <p>ليس لديك حساب؟ <Link to="/register">إنشاء حساب جديد</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;