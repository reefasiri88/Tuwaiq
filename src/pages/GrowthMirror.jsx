import React from "react";
import "../styles/GrowthMirror.css";

function GrowthMirror() {
  return (
    <div className="growthmirror-page">
      <div className="growthmirror-hero">
        <div className="growthmirror-tag">⚙︎ مرآة النمو</div>
        <h1 className="growthmirror-title">مرآة النمو الذكية</h1>
        <p className="growthmirror-desc">
          اكتشف لحظات التطوير داخل طويق، وشاهد كيف تنمو أفكارك ومشاريعك بمرور الوقت.
        </p>
      </div>

      <div className="growthmirror-cards">
        <div className="growthmirror-card">
          <h3>عدد المشاريع الحالية</h3>
          <p className="value">15 مشروع</p>
        </div>

        <div className="growthmirror-card">
          <h3>نسبة التشابه العامة</h3>
          <p className="value">18%</p>
          <p className="desc">من الأفكار كانت مشابهة وتم رصدها</p>
        </div>

        <div className="growthmirror-card">
          <h3>المشاريع التي تحتاج تعديل</h3>
          <p className="value">3 مشاريع</p>
          <p className="desc">بانتظار التطوير والتحسين</p>
        </div>

        <div className="growthmirror-card">
          <h3>مجالات الأفكار</h3>
          <p className="desc">
            تعرف على المجالات التي تركز فيها مشاريعك وضع نطاق تأثيرك.
          </p>
        </div>

        <div className="growthmirror-card">
          <h3>تحليل التقدم العام</h3>
          <p className="desc">
            رؤية تحليلية دقيقة تكشف نقاط القوة والفرص لتحسين الأداء.
          </p>
        </div>

        <div className="growthmirror-card">
          <h3>العد التنازلي للمشاريع</h3>
          <p className="desc">
            تابع موعد انتهاء أو بداية المرحلة التالية لمشاريعك الحالية.
          </p>
        </div>

        <div className="growthmirror-card">
          <h3>بيانات أعضاء الفريق</h3>
          <p className="desc">
            راقب نشاط أعضاء الفريق وتوزيع المهام لتحسين التنسيق الجماعي.
          </p>
        </div>

        <div className="growthmirror-card">
          <h3>مؤشر التطور العام</h3>
          <p className="value">+32%</p>
          <p className="desc">معدل التطور مقارنة بالشهر الماضي.</p>
        </div>
      </div>
    </div>
  );
}

export default GrowthMirror;
