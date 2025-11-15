import React, { useState } from "react";
import "../styles/Register.css";
import tuwaqImage from "../assets/tuwaq-bg.png";
import { Link, useNavigate } from "react-router-dom";

// Firebase imports
import { auth, db } from "../firebase"; 
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";


const Register = () => {
  const navigate = useNavigate();

  // 🔹 لتخزين بيانات النموذج
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "",
    course: "",
  });

  // 🔹 تحديث بيانات الـ input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 كود التسجيل فعليًا
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      // 1) تسجيل الحساب في Firebase Authentication
      const res = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const uid = res.user.uid;

      // 2) تخزين بيانات المستخدم في Firestore داخل users/uid
      await setDoc(doc(db, "users", uid), {
        uid,
        name: form.name,
        email: form.email,
        phone: form.phone,
        role: form.role,
        course: form.course,
        accepted_terms: true,
        created_at: serverTimestamp()
      });

      alert("🎉 تم إنشاء الحساب بنجاح!");
      navigate("/"); // إعادة التوجيه للصفحة الرئيسية

    } catch (error) {
     console.log("Firebase Error:", error);
    alert("⚠️ حدث خطأ أثناء التسجيل: " + error.message);

    }
  };

  return (
    <div className="register-container">
      {/* الفورم - على اليسار */}
      <div className="register-form">
        <div className="register-header">
          <h2>
            مرحبًا بك في <span>عين طويق</span>
          </h2>
          <p>يرجى ملء معلوماتك أدناه لإنشاء حساب</p>
        </div>

        <form onSubmit={handleRegister}>
          <label>الاسم</label>
          <input
            type="text"
            name="name"
            placeholder="اكتب اسمك الكامل"
            required
            onChange={handleChange}
          />

          <label>البريد الإلكتروني</label>
          <input
            type="email"
            name="email"
            placeholder="example@email.com"
            required
            onChange={handleChange}
          />

          <label>كلمة المرور</label>
          <input
            type="password"
            name="password"
            placeholder="••••••"
            required
            onChange={handleChange}
          />

          <label>رقم الجوال</label>
          <input
            type="text"
            name="phone"
            placeholder="05xxxxxxxx"
            required
            onChange={handleChange}
          />

          <label>الدور في الفريق</label>
          <select name="role" required onChange={handleChange}>
            <option value="">اختر الدور</option>
            <option value="leader">قائد الفريق</option>
            <option value="developer">مبرمج</option>
            <option value="designer">مصمم واجهات</option>
            <option value="ai">مختص ذكاء اصطناعي</option>
            <option value="member">عضو</option>
          </select>

          <label>المقرر</label>
          <select name="course" required onChange={handleChange}>
            <option value="">اختر المقرر</option>
            <option value="Python">Python</option>
            <option value="C++">C++</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Holberton">Holberton</option>
            <option value="Data Science">Data Science</option>
          </select>

          <div className="terms">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">أوافق على الشروط والأحكام</label>
          </div>

          <button type="submit">تسجيل حساب</button>
        </form>

        <div className="register-footer">
          <p>
            لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
          </p>
        </div>
      </div>

      {/* الصورة - على اليمين */}
      <div className="register-image">
        <img src={tuwaqImage} alt="عين طويق" />
      </div>
    </div>
  );
};

export default Register;
