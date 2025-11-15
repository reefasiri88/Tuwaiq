import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/SubmitIdeacasess/duplicate.css";

export default function Duplicate() {
  const navigate = useNavigate();

  // الانتقال لصفحة التقرير التحليلي
  const goToReport = () => {
    navigate("/analysis-report");
  };

  // الانتقال لصفحة دمج المشاريع
  const goToMerge = () => {
    navigate("/merge-projects"); 
  };

  return (
    <div className="dup-container">
      <div className="dup-card">

        {/* الصورة العلوية */}
        <div className="dup-header-image"></div>

        {/* العنوان */}
        <h1 className="dup-title">فكرتك مكررة من مشروع سابق</h1>

        {/* وصف */}
        <p className="dup-subtitle">
          تحليل "عين طويق" أظهر أن فكرتك متطابقة مع مشروع مُسجل مسبقًا في المنصة.
          يمكنك مراجعة المشروع الأصلي أو تعديل فكرتك وإعادة التحليل.
        </p>

        {/* ثلاث أعمدة */}
        <div className="dup-stats">

          <div className="dup-stat">
            <div className="dup-icon name"></div>
            <h3>اسم المشروع</h3>
            <p className="dup-value">سند</p>
          </div>

          <div className="dup-stat">
            <div className="dup-icon folder"></div>
            <h3>المقرر</h3>
            <p className="dup-value">إدارة تصميم الواجهات</p>
          </div>

          <div className="dup-stat">
            <div className="dup-icon link"></div>
            <h3>رابط المشروع</h3>
            <p className="dup-link">
              <a href="https://tuwaiq.edu.sa">https://tuwaiq.edu.sa</a>
            </p>
          </div>

        </div>

        {/* الأزرار */}
        <div className="dup-buttons">
          <button className="dup-btn-outline" onClick={goToMerge}>
            اقتراح دمج المشاريع
          </button>

          {/*هذا زر التقرير التحليلي اقترح اننا ما نحطه بس نكتفي بالدمج
          <button className="dup-btn-main" onClick={goToReport}>
            التقرير التحليلي والاقتراحات
          </button>*/}
        </div>

        {/* الملاحظة */}
        <p className="dup-note">
          تم حفظ هذه النتيجة في أرشيف الأفكار السابقة. يمكنك تعديلها لاحقًا.
        </p>
      </div>
    </div>
  );
}
