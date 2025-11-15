import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/SubmitIdeacasess/allowedduplicate.css";

export default function AllowedDuplicate() {
  const navigate = useNavigate();

  // الانتقال لصفحة الإلهام القادمة من الوكيل الذكي
  const goToInspiration = () => {
    navigate("/inspiration");
  };

  // الانتقال لصفحة التكامل (أو الرئيسية لو تبين)
  const skip = () => {
    navigate("/integration");
  };

  return (
    <div className="ad-container">
      <div className="ad-card">

        {/* الصورة العلوية */}
        <div className="ad-header-image"></div>

        {/* العنوان */}
        <h1 className="ad-title">تم تسجيل فكرتك بنجاح</h1>

        {/* الوصف */}
        <p className="ad-subtitle">
          تم حفظ فكرتك في نظام "عين طويق" دون تحليل تشابه لأن هدف هذا المقرر هو
          جودة التنفيذ والتصميم أكثر من تقدير الفكرة. الآن يمكنك الانطلاق نحو تنفيذ
          مشروعك، وسيساعدك الوكيل الذكي في استلهام تصميم مناسب لفكرتك.
        </p>

        {/* الأزرار */}
        <div className="ad-buttons">
          <button className="ad-btn-main" onClick={goToInspiration}>
            احصل على إلهام مرئي
          </button>

          <button className="ad-btn-outline" onClick={skip}>
            تخطي
          </button>
        </div>

      </div>
    </div>
  );
}
