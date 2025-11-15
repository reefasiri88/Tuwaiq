import React from "react";
import "../styles/AnalysisReport.css";

export default function AnalysisReport() {

  // مؤقتاً داتا ثابتة للتجربة
  const mock = {
    summary:
      "مشروع يهدف إلى تطوير تجربة تعلم شخصية باستخدام الذكاء الاصطناعي لتحليل سلوك المتدرب وتكييف المحتوى تلقائياً.",
    keywords: ["نمط سريع", "ألوان بسيطة", "Line Icons"],
    suggestions: [
      "استخدام ألوان بسيطة لخلق تجربة تعليمية جذابة.",
      "إضافة أيقونات خطية بسيطة Line Icons.",
      "إضافة رسومات بسيطة تعبر عن النتائج.",
    ],
    externalLinks: [
      { title: "تطبيقات تعليمية - Dribbble", num: 1 },
      { title: "واجهات تعليمية - Behance", num: 2 },
      { title: "قوالب تعليمية - Figma Community", num: 3 },
    ],
  };

  return (
    <div className="ar-container">

      {/* الهيدر البصري */}
      <div className="ar-hero">
        <div className="ar-hero-image"></div>
        <h1 className="ar-hero-title">دعنا نحول فكرتك إلى تجربة بصرية مميزة تعكس هدف مشروعك</h1>
      </div>

      {/* بطاقة معايير التصميم */}
      <div className="ar-section">
        <h2 className="ar-section-title">يقترح الوكيل الذكي هوية بصرية أولية لمشروعك:</h2>

        <div className="ar-tags">
          <div className="ar-tag">{mock.keywords[0]}</div>
          <div className="ar-tag">{mock.keywords[1]}</div>
          <div className="ar-tag">{mock.keywords[2]}</div>
        </div>
      </div>

      {/* ملخص المشروع */}
      <div className="ar-box">
        <h3 className="ar-box-title">ملخص المشروع</h3>
        <p className="ar-box-text">{mock.summary}</p>
      </div>

      {/* مساعد الإلهام المرئي */}
      <div className="ar-big-box">
        <h3 className="ar-big-title">مساعد الإلهام المرئي</h3>

        <div className="ar-list">
          {mock.suggestions.map((s, i) => (
            <div key={i} className="ar-list-item">
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* روابط خارجية */}
      <div className="ar-big-box">
        <h3 className="ar-big-title">روابط إلهام خارجية</h3>

        <div className="ar-ext-list">
          {mock.externalLinks.map((link, i) => (
            <div key={i} className="ar-ext-item">
              <span>{link.title}</span>
              <span className="ar-ext-num">{link.num}</span>
            </div>
          ))}
        </div>

        <p className="ar-ext-note">
          استفد من هذه المصادر كمنطلق للانطلاق، ثم أضف لمستك الخاصة... الإبداع يصنع البداية، والإلهام يصنع الفرق.
        </p>
      </div>
    </div>
  );
}
