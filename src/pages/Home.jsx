import React from "react";
import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* القسم الأول: الواجهة الرئيسية */}
      <section className="hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <div className="grid-floor"></div>
          <h1>عين طويق الذكية – وكيل توكيلي يمنع التكرار ويخلق التعاون</h1>
          <p>
            منصة ذكاء اصطناعي مؤسسية تعمل فوق أنظمة طويق، تفهم المشاريع،
            تكتشف التشابه وتقترح التعاون تلقائيًا.
          </p>
          <Link to="/submitidea" className="idea-btn">
            تسجيل فكرة
          </Link>
        </div>
      </section>

      {/* القسم الثاني: المشكلة */}
      <section className="problem-section">
        <div className="glow-drop"></div>
        <button className="discover-btn">اكتشف التحدي الحقيقي</button>
        <h2 className="problem-title">المشكلة</h2>
        <p className="problem-desc">
          في بيئة طويق التعليمية تتكرر المشاريع وتنشط الجهود بسبب غياب التنسيق
          والرؤية الموحدة.
        </p>

        <div className="problem-cards">
          <div className="card">
            <i className="icon">📁</i>
            <h3>تكرار المشاريع والمحتوى داخل الأكاديميات دون تنسيق مسبق.</h3>
          </div>

          <div className="card">
            <i className="icon">⏱️</i>
            <h3>ضياع الوقت والموارد في تطوير أفكار متشابهة بدل توحيد الجهود.</h3>
          </div>

          <div className="card">
            <i className="icon">💡</i>
            <h3>
              ضعف في قياس الأثر الفعلي للتعاون أو التكرار داخل المؤسسة التعليمية.
            </h3>
            
          </div>
        </div>
      </section>


      <section className="solution-section">
  <div className="solution-header">
    <button className="solution-btn">شاهد كيف يحلها عين طويق</button>
    <h2>الحل</h2>
    <p className="solution-desc">
      عين طويق الذكية توكيل ذكي يرصد المحتوى لحظيًا، ويحّول التكرار إلى فرص تعاون فعّالة.
    </p>
  </div>

  <div className="solution-box">
    <p>
      هل يمكن للذكاء الاصطناعي أن يحوّل التكرار إلى فرص حقيقية؟{" "}
    </p>
    <p>كيف سيساعد طويق عندما قدّر مشاريعها بعينٍ ذكية ترصد التكرار؟</p>
  </div>

  <div className="solution-columns">
    <div className="solution-col">
      <p>يفهم المعنى الدلالي للأفكار، لا مجرد الكلمات، ويكتشف التشابه بذكاء.</p>
    </div>
    <div className="solution-col">
      <p>عين طويق الذكية وكيل ذكاء اصطناعي توكيلي يرصد المشاريع لحظيًا.</p>
    </div>
    <div className="solution-col">
      <p>يعرض تقارير ومرآة نمو ذكية توضّح الأثر، الوقت الموفر، ومستوى التعاون.</p>
    </div>
    <div className="solution-col">
      <p>يقترح الدمج أو التطوير أو التعاون بين الفرق لتسريع الإنتاج وتحسين الجودة.</p>
    </div>
  </div>
</section>

    </>
  );
}

export default Home;
