import React from "react";
import "../styles/Integration.css";

// ✅ المسارات الصحيحة للأيقونات بناءً على مجلدك
import googleCalendar from "../assets/GoogleCalendar.png";
import googleDrive from "../assets/GoogleDrive.png";
import notion from "../assets/Notion.png";
import discord from "../assets/Discord.svg";
import miro from "../assets/Miro.png";
import figma from "../assets/Figma.svg";
import trello from "../assets/Trello.png";
import powerautomate from "../assets/Powerautomate.png";
import dribbble from "../assets/icons/Dribbble.svg";

function Integration() {
  const tools = [
    {
      name: "Google Calendar",
      img: googleCalendar,
      desc: "تمكنك من تنظيم مشاريعك وجدولة المهام بسهولة.",
    },
    {
      name: "Google Drive",
      img: googleDrive,
      desc: "احفظ ملفاتك وشاركها مع فريقك بسلاسة.",
    },
    {
      name: "Notion",
      img: notion,
      desc: "منصة متكاملة لإدارة المشاريع وتوثيق الأفكار.",
    },
    {
      name: "Discord",
      img: discord,
      desc: "تواصَل مع الفريق بإبداع وسهولة باستخدام القنوات المرئية والصوتية.",
    },
    {
      name: "Miro",
      img: miro,
      desc: "ارسم الأفكار وشاركها مع الفريق في مساحة عمل تفاعلية.",
    },
    {
      name: "Figma",
      img: figma,
      desc: "صمّم واجهات المستخدم وتعاون مع فريقك في الوقت الفعلي.",
    },
    {
      name: "Trello",
      img: trello,
      desc: "نظم مهامك ومشاريعك باستخدام القوائم والبطاقات بسهولة.",
    },
    {
      name: "Power Automate",
      img: powerautomate,
      desc: "أتمت سير عملك من خلال التكامل بين الأنظمة والتطبيقات.",
    },
    {
      name: "Dribbble",
      img: dribbble,
      desc: "اكتشف الإلهام من المصممين حول العالم وشارك أعمالك.",
    },
  ];

  return (
    <div className="integration-page">
      {/* ===== Hero Section ===== */}
      <section className="integration-hero">
        <div className="hero-left">
          <div className="circle-grid">
            <div className="circle">
              {tools.slice(0, 6).map((tool, index) => (
                <img key={index} src={tool.img} alt={tool.name} />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <h1>
            الأدوات التي تساعدك <br /> على بناء فكرتك بشكل{" "}
            <span>أسرع وأذكى</span>
          </h1>
          <p>
            استمتع بربط الأدوات المفضلة لديك لتعزيز الإنتاجية والعمل الجماعي.
            جميع المنصات التي تحتاجها في مكان واحد لتبسيط سير عملك.
          </p>
        </div>
      </section>

      {/* ===== Tools Section ===== */}
      <section className="tools-section">
        <div className="tools-grid">
          {tools.map((tool, index) => (
            <div className="tool-card" key={index}>
              <img src={tool.img} alt={tool.name} />
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Integration;
