import React from "react";
import "../styles/About.css";

import reef from "../assets/team/reef.png";
import retaj from "../assets/team/retaj.png";
import ala from "../assets/team/ala.png";
import khulood from "../assets/team/noPic.png";
import moath from "../assets/team/noPic.png";

const About = () => {
  const team = [
    {
      name: "ريتاج الرشيد",
      position: "ليدر الفريق",
      role: "UI/UX Designer",
      img: retaj,
      desc: `تقود فريق “عين طويق” برؤية تصميمية تجمع بين البساطة والتجربة الغنية...
      `
    },
    {
      name: "آلاء الحجاج",
      role: "AI Engineer",
      img: ala,
      desc: `تعمل على تطوير نماذج الذكاء الاصطناعي والوكلاء التوكيلية...`
    },
    {
      name: "ريف العسيري",
      role: "Web Developer",
      img: reef,
      desc: `مبرمجة متخصصة في تطوير الأنظمة المتكاملة (Full Stack)...`
    },
    {
      name: "خلود القحطاني",
      role: "Data Analyst & Dashboard Designer",
      img: khulood,
      desc: `متخصصة في تحليل البيانات التعليمية وتصميم لوحات المعلومات...`
    },
    {
      name: "مزون علي",
      role: "Strategic Data Planner",
      img: moath,
      desc: `تربط بين التحليل والقرارات التنفيذية عبر تحويل البيانات إلى خطط تأثير...`
    }
  ];

  return (
    <section className="about-page">
      {/* ====== الهيرو ====== */}
      <div className="about-hero">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>

        <div className="hero-content text-right-box">


          <h1>
            تعرف على فريق <span>عين طويق</span>
          </h1>
          <p>
            فريق يجمع بين الذكاء التقني والإبداعي، يعمل على تطوير منصة
            <b> عين طويق الذكية </b>
            لتكون منظومة مؤسسية تربط بين الجهود وتدعم الابتكار.
          </p>
        </div>
      </div>

      {/* ====== قسم الفريق ====== */}
      <div className="team-section">
        <h2>فريق عين طويق</h2>

        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.img} alt={member.name} />
              <h3>{member.name}</h3>

              {member.position && (
                <p className="position">{member.position}</p>
              )}

              <p className="role">{member.role}</p>
              <p className="desc">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
