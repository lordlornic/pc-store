import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiUserPlus, FiCpu } from "react-icons/fi";
import "../styles/auth.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("techforge_users")) || [];
    
    // التحقق إذا كان الإيميل مسجل مسبقاً
    const userExists = users.some((u) => u.email === email);
    if (userExists) {
      setError("البريد الإلكتروني مستخدم بالفعل، جرب تسجيل الدخول.");
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("techforge_users", JSON.stringify(users));
    localStorage.setItem("techforge_current_user", JSON.stringify(newUser));

    alert("تم إنشاء الحساب بنجاح!");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <FiCpu />
          <h2>TechForge</h2>
          <p>إنشاء حساب جديد وعضوية مميزة</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="input-group">
            <FiUser className="input-icon" />
            <input
              type="text"
              placeholder="الاسم الكامل"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
            <FiUserPlus /> تسجيل الحساب
          </button>
        </form>

        <div className="auth-footer">
          <p>لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Register;