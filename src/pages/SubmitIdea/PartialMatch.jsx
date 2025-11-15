import React from "react";
import { useNavigate } from "react-router-dom"; 
import "../../styles/PartialMatch.css";

export default function PartialMatch() {
  const navigate = useNavigate(); // ⭐ لعمل التنقل

  const goToReport = () => {
    navigate("/analysis-report"); // ⭐ صفحة التقرير التحليلي
  };

  return (
    <div className="pm-container">
      <div className="pm-card">

        {/* الصورة */}
        <div className="pm-header-image"></div>

        {/* العنوان والوصف */}
        <h1 className="pm-title">تم العثور على فكرة مشابهة لمشروعك</h1>
        <p className="pm-subtitle">
          يبدو أن هناك مشروعًا آخر قريبًا من فكرتك من حيث الهدف أو المحتوى.
          يمكنك استعراضه واختيار أحد الخيارات التالية لتطوير فكرتك أو التعاون مع الفريق الآخر.
        </p>

        {/* ثلاث أعمدة */}
        <div className="pm-stats">
          <div className="pm-stat">
            <div className="pm-icon idea"></div>
            <h3>وصف الفكرة</h3>
            <p className="pm-desc">
              منصة ذكية لإدارة المحفظات الزراعية وتحويلها إلى منتجات مستدامة باستخدام الذكاء الاصطناعي لتعزيز الإنتاجية وتقليل الهدر.
            </p>
          </div>

          <div className="pm-stat">
            <div className="pm-icon rate"></div>
            <h3>نسبة التشابه</h3>
            <p className="pm-value">25%</p>
          </div>

          <div className="pm-stat">
            <div className="pm-icon name"></div>
            <h3>اسم المشروع</h3>
            <p className="pm-value">سند</p>
          </div>
        </div>

        {/* الأزرار */}
        <div className="pm-buttons">
          <button className="pm-btn-main" onClick={goToReport}>
            التقرير التحليلي والاقتراحات
          </button>
        </div>

        {/* ملاحظة */}
        <p className="pm-note">
          يتم استخدام التحليل لتحسين دقة التحليل في المستقبل.
        </p>

      </div>
    </div>
  );
}
