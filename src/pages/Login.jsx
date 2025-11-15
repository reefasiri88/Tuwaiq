import React, { useState } from "react";
import "../styles/Login.css";
import tuwaqImage from "../assets/tuwaq-bg.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// ------------------ Firebase ------------------
import { auth, db } from "../firebase"; 
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
// ------------------------------------------------

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // تسجيل الدخول عبر Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // جلب بيانات المستخدم من Firestore
      const userRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userRef);

      if (!userDoc.exists()) {
        alert("⚠️ لم يتم العثور على بيانات المستخدم!");
        return;
      }

      console.log("User Data:", userDoc.data());

      alert("✔️ تم تسجيل الدخول بنجاح!");
      navigate("/"); // انتِ تحطين وجهة الصفحة اللي تبينها
    } catch (error) {
      console.error("Login Error:", error);
      alert("❌ هناك خطأ في تسجيل الدخول. تحقق من البيانات.");
    }
  };

  return (
    <div className="login-container">
      {/* الجزء الأيسر: نموذج تسجيل الدخول */}
      <div className="login-form">
        <div className="login-header">
          <h2>مرحبًا بك في <span>عين طويق</span></h2>
          <p>سجّل دخولك للوصول إلى النظام</p>
        </div>

        <form onSubmit={handleLogin}>
          <label>البريد الإلكتروني</label>
          <input 
            type="email" 
            placeholder="example@domain.com" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>كلمة المرور</label>
          <input 
            type="password" 
            placeholder="••••••" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">تذكرني</label>
          </div>

          <button type="submit">تسجيل الدخول</button>
        </form>

        <div className="login-footer">
          <a href="#">هل نسيت كلمة المرور؟</a>
          <p>
            ليس لديك حساب؟ <Link to="/register">أنشئ حساب</Link>
          </p>
        </div>
      </div>

      {/* الجزء الأيمن: الصورة */}
      <div className="login-image">
        <img src={tuwaqImage} alt="عين طويق" />
      </div>
    </div>
  );
};

export default Login;
