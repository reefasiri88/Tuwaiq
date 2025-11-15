import React, { useState } from "react";
import "../styles/Chatbot.css";

function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
  };

  return (
    <div className="chatbot-page">
      <div className="chatbot-overlay">
        <div className="chatbot-container">
          <h2 className="chatbot-title">مساء الخير </h2>
          <p className="chatbot-subtitle">كيف يمكنني مساعدتك اليوم؟</p>

          <div className="chatbot-box">
            <div className="chat-display">
              {messages.map((msg, i) => (
                <div key={i} className={`msg ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="chat-input">
              <input
                type="text"
                placeholder="إسأل مساعدك الذكي"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <div className="icons">
                <button className="icon-btn">၊၊||၊|။</button>
                <button className="icon-btn send" onClick={handleSend}>
                  ➤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
