import React, { useState } from "react";
import "../styles/MergeProjects.css";
import mergeImage from "../assets/tuwaq-bg.png";

export default function MergeProjects() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    project: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("📩 تم إرسال طلب الدمج بنجاح! سنتواصل مع الفريق الآخر");
  };

  return (
    <div className="merge-container">
      <h1 className="merge-title">تواصل مع الفريق الآخر</h1>

      <div className="merge-card">

        {/* الصورة اليسار */}
        <div className="merge-image">
          <img src={mergeImage} alt="Merge Visual" />
        </div>

        {/* النموذج */}
        <form className="merge-form" onSubmit={handleSubmit}>
          <h2 className="merge-form-title">اقتراح دمج مشروعين</h2>
          <p className="merge-form-sub">
            أرسل طلبك للتواصل مع الفريق الآخر لبحث الدمج وتوحيد الجهود.
          </p>

          <div className="merge-row">
            <input
              type="text"
              placeholder="الاسم الأول"
              onChange={(e) => handleChange("firstName", e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="الاسم الأخير"
              onChange={(e) => handleChange("lastName", e.target.value)}
              required
            />
          </div>

          <input
            type="text"
            placeholder="اسم المشروع"
            onChange={(e) => handleChange("project", e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="البريد الإلكتروني"
            onChange={(e) => handleChange("email", e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="رقم الجوال"
            onChange={(e) => handleChange("phone", e.target.value)}
            required
          />

          <textarea
            placeholder="الرسالة"
            rows="4"
            onChange={(e) => handleChange("message", e.target.value)}
            required
          />

          <button type="submit" className="merge-submit">
            إرسال
          </button>
        </form>
      </div>
    </div>
  );
}
