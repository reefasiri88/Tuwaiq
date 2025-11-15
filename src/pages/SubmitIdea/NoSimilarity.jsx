import React from "react";
import { useNavigate } from "react-router-dom"; 
import "../../styles/SubmitIdeacasess/NoSimilarity.css";
import ideaImage from "../../assets/NoSimilarity.png";

const NoSimilarity = () => {
  const navigate = useNavigate();

  const handleSave = () => {
    alert("🎉 تم حفظ الفكرة بنجاح!");
    navigate("/");
  };

  const handleDevelop = () => {
    navigate("/integration");
  };

  return (
    <div className="result-container">
      <div className="result-box">   {/* ← هنا التعديل المهم */}

        <img src={ideaImage} alt="Idea Illustration" className="result-image" />

        <h1 className="result-title">مبروك! فكرتك جديدة ومميزة</h1>

        <p className="result-text">
          تحليل <strong>“عين طويق”</strong> يؤكد أن فكرتك فريدة من نوعها ولا يوجد أي مشروع مشابه.
          يمكنك الآن حفظها أو البدء في تطويرها.
        </p>

        <div className="result-actions">
          <button className="btn-secondary" onClick={handleDevelop}>
            ابدأ تطوير المشروع
          </button>

          <button className="btn-primary" onClick={handleSave}>
            حفظ الفكرة
          </button>
        </div>

        <p className="result-note">
          سيتم إضافة فكرتك إلى قاعدة البيانات ليتم مقارنتها مع الأفكار المستقبلية.
        </p>

      </div>
    </div>
  );
};

export default NoSimilarity;
