import React from "react";
import "../styles/InspirationVisual.css";
import heroImage from "../assets/anaicon.png"; 

export default function InspirationVisual() {
  return (
    <div className="inspv-container">

      {/* ===== الهيرو ===== */}
      <div className="inspv-hero">
        <div className="inspv-hero-content">
          <h1>
            دعنا نحوّل فكرتك إلى<br />
            <span>تجربة بصرية مميزة</span><br />
            تعكس هدف مشروعك
          </h1>
        </div>

        <img src={heroImage} alt="visual inspiration" className="inspv-hero-img" />
      </div>

      {/* ===== المقترحات العلوية ===== */}
      <div className="inspv-suggestions">
        <h3 className="section-title">اقترح الوكيل الذكي هوية بصرية أولية لمشروعك:</h3>

        <div className="inspv-options">
          <div className="inspv-option">
            <span className="icon purple"></span>
            <p>الهوية: أسلوب فني أبسط، رسمي، نقي</p>
          </div>

          <div className="inspv-option">
            <span className="icon pink"></span>
            <p>الألوان: تدرجات بنفسجي – وردي</p>
          </div>

          <div className="inspv-option">
            <span className="icon blue"></span>
            <p>الخط المقترح: Noto Sans / Open Sans</p>
          </div>

          <div className="inspv-option">
            <span className="icon green"></span>
            <p>أسلوب الأيقونات: Line Icons (أيقونات بسيطة)</p>
          </div>
        </div>
      </div>

      {/* ===== ملخص المشروع ===== */}
      <div className="inspv-box">
        <h3 className="section-title">ملخص المشروع</h3>
        <p className="inspv-desc">
          مشروع يهدف إلى تطوير تجربة تعلم شخصية باستخدام الذكاء الاصطناعي
          لتحليل سلوك المتدرّب وتكييف المحتوى تلقائياً.
        </p>
      </div>

      {/* ===== مساعد الإلهام المرئي ===== */}
      <div className="inspv-box">
        <h3 className="section-title">مساعد الإلهام المرئي</h3>

        <div className="inspv-list">
          <div className="inspv-item">استخدام التصميم البصري المبسط لجذب المستخدم.</div>
          <div className="inspv-item">يفضل استخدام أسلوب Minimal UI لسهولة الوصول.</div>
          <div className="inspv-item">اختيار ألوان ناعمة لأن الفكرة تعليمية ومناسباتها عديدة.</div>
          <div className="inspv-item">يفضل استخدام توزيع سلس للمحتوى لسهولة استيعاب المفاهيم.</div>
          <div className="inspv-item">إضافة عناصر تفاعلية خفيفة لتحسين الاستيعاب.</div>
          <div className="inspv-item">مناسب جداً استخدام Gamified Learning UI لتحسين التفاعل.</div>
        </div>
      </div>

      {/* ===== روابط خارجية ===== */}
      <div className="inspv-box">
        <h3 className="section-title">روابط إلهام خارجية</h3>

        <div className="inspv-links">
          <a className="inspv-link" href="#">1 — تطبيقات تعليمية · Dribbble</a>
          <a className="inspv-link" href="#">2 — واجهات تعليمية · Behance</a>
          <a className="inspv-link" href="#">3 — قوالب تعليمية · Figma Community</a>
        </div>

        <p className="inspv-footer-note">
          استفد من هذه التصاميم كنقطة انطلاق، ثم أضف لمستك الخاصّة، الذكاء يصنع البداية… والإبداع يصنع الفرق.
        </p>
      </div>

    </div>
  );
}
