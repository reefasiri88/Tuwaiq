import React, { useState, useEffect } from "react";
import "../../styles/SubmitIdea.css";
import { auth, db } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const SubmitIdea = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const [idea, setIdea] = useState({
    teamName: "",
    projectName: "",
    course: "",
    category: "",
    technologyStack: "",
    problem: "",
    solution: "",
    impact: "",
    audience: "",
  });

  const [members, setMembers] = useState([
    { firstName: "", lastName: "", email: "" },
  ]);

  const handleAddMember = () => {
    setMembers([...members, { firstName: "", lastName: "", email: "" }]);
  };

  const handleRemoveMember = (index) => {
    const updated = [...members];
    updated.splice(index, 1);
    setMembers(updated);
  };

  const handleMemberChange = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const handleChange = (field, value) => {
    setIdea({ ...idea, [field]: value });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("⚠ يجب تسجيل الدخول أولاً");
      return;
    }

    try {
      // 1️⃣ إرسال الفكرة للباك إند للتحليل فقط
      const response = await fetch("http://127.0.0.1:5000/analyze-idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.uid,
          idea,
          team_members: members,
        }),
      });

      const data = await response.json();
      console.log("🔥 Flask Response:", data);

      const status = data.classification || "UNKNOWN";

      // 2️⃣ إذا كانت UNIQUE → نحفظها في Firestore
      if (status === "UNIQUE") {
        await addDoc(collection(db, "ideas"), {
          ...idea,
          team_members: members,
          user_id: user.uid,
          created_at: serverTimestamp(),
        });
      }

      // 3️⃣ التنبيه
      alert(`🎉 تم تحليل الفكرة!\nالنتيجة: ${status}`);

      // 4️⃣ التوجيه حسب الحالة
      if (status === "UNIQUE") {
        navigate("/NoSimilarity", { state: { result: data.details } });
      } else if (status === "SIMILAR") {
        navigate("/PartialMatch", { state: { result: data.details } });
      } else if (status === "DUPLICATE") {
        navigate("/Duplicate", { state: { result: data.details } });
      }

    } catch (error) {
      console.error("❌ Error:", error);
      alert("⚠ حدث خطأ أثناء إرسال الفكرة أو تحليلها");
    }
  };

  return (
    <div className="submit-page">
      <div className="submit-header">
        <h1>
          شارك فكرتك مع <span className="highlight">عين طويق</span>
        </h1>
        <p>بالإرادة تصنع الفرق وتُلهم الآخرين ! سجّل فكرتك وكن جزءًا من الإبداع</p>
      </div>
      <form className="submit-form" onSubmit={handleSubmit}>
        <h2>نموذج تسجيل الفكرة</h2>

        <div className="form-row">
          <div className="form-group">
            <label>اسم الفريق *</label>
            <input
              type="text"
              required
              placeholder="اكتب اسم الفريق"
              onChange={(e) => handleChange("teamName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>اسم المشروع *</label>
            <input
              type="text"
              required
              placeholder="اكتب اسم المشروع"
              onChange={(e) => handleChange("projectName", e.target.value)}
            />
          </div>
        </div>

        <div className="form-row triple">
          <div className="form-group">
            <label>المقرر</label>
            <select
              required
              onChange={(e) => handleChange("course", e.target.value)}
            >
              <option value="">اختر</option>
              <option value="Python">Python</option>
              <option value="C++">C++</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Holberton">Holberton</option>
              <option value="Data Science">Data Science</option>
            </select>
          </div>

          <div className="form-group">
            <label>مجال الفكرة *</label>
            <select
              required
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="">اختر</option>
              <option value="health">صحي</option>
              <option value="education">تعليمي</option>
              <option value="technology">تقني</option>
              <option value="entertainment">ترفيهي</option>
            </select>
          </div>

          <div className="form-group">
            <label>التقنيات المستخدمة *</label>
            <select
              required
              onChange={(e) => handleChange("technologyStack", e.target.value)}
            >
              <option value="">اختر</option>
              <option value="Python">Python</option>
              <option value=".NET">.NET</option>
              <option value="Figma">Figma</option>
              <option value="Power BI">Power BI</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>وصف المشكلة *</label>
          <textarea
            rows="3"
            required
            placeholder="صف المشكلة بالتفصيل"
            onChange={(e) => handleChange("problem", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>الحل المقترح *</label>
          <textarea
            rows="3"
            required
            placeholder="اشرح الحل المقترح بالتفصيل"
            onChange={(e) => handleChange("solution", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>الأثر المحتمل *</label>
          <textarea
            rows="3"
            required
            placeholder="ما هو الأثر المتوقع؟"
            onChange={(e) => handleChange("impact", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>الفئة المستهدفة *</label>
          <textarea
            rows="3"
            required
            placeholder="من هي الفئة المستهدفة من فكرتك؟"
            onChange={(e) => handleChange("audience", e.target.value)}
          />
        </div>

        {members.map((member, index) => (
          <div key={index} className="member-section">
            <h3>العضو {index + 1}</h3>

            <div className="form-row">
              <div className="form-group">
                <label>الاسم الأول *</label>
                <input
                  type="text"
                  required
                  value={member.firstName}
                  placeholder="اكتب الاسم الأول"
                  onChange={(e) =>
                    handleMemberChange(index, "firstName", e.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label>الاسم الأخير *</label>
                <input
                  type="text"
                  required
                  value={member.lastName}
                  placeholder="اكتب الاسم الأخير"
                  onChange={(e) =>
                    handleMemberChange(index, "lastName", e.target.value)
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>البريد الإلكتروني *</label>
              <input
                type="email"
                required
                value={member.email}
                placeholder="example@email.com"
                onChange={(e) =>
                  handleMemberChange(index, "email", e.target.value)
                }
              />
            </div>

            {members.length > 1 && (
              <button
                type="button"
                className="remove-member-btn"
                onClick={() => handleRemoveMember(index)}
              >
                حذف العضو
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="add-member-btn"
          onClick={handleAddMember}
        >
          <span>+</span> إضافة عضو آخر
        </button>

        <button type="submit" className="submit-btn glow">
          تسجيل الفكرة
        </button>
      </form>
    </div>
  );
};

export default SubmitIdea;
