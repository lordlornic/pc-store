import React, { useState } from "react";
import {
  FiCpu,
  FiMessageCircle,
  FiX,
  FiSend
} from "react-icons/fi";
import "../styles/chat.css";

export default function Chat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "مرحبًا بك في TechForge 👋"
    },
    {
      id: 2,
      type: "bot",
      text: "كيف نقدر نساعدك؟ تقدر تسألنا عن التجميع، القطع، الصيانة أو الاستشارة."
    }
  ]);

  function sendMessage() {
    const text = message.trim();

    if (!text) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      text: text
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");

    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        type: "bot",
        text: "وصلت رسالتك ✅ حاليًا المحادثة تجريبية، وسيتم ربطها لاحقًا بنظام المحادثة الفعلي."
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 700);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      <button
        className={`chat-floating-btn ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        title="المحادثة"
        aria-label="فتح المحادثة"
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </button>

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-logo">
                <FiCpu />
              </div>

              <div>
                <h3>محادثة TechForge</h3>

                <span className="chat-online">
                  <span className="chat-status"></span>
                  متصل الآن
                </span>
              </div>
            </div>

            <button
              className="chat-close-btn"
              onClick={() => setIsOpen(false)}
              title="إغلاق"
            >
              <FiX />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-message ${msg.type}`}
              >
                <div className="chat-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="اكتب رسالتك..."
              rows="1"
            />

            <button
              className="chat-send-btn"
              onClick={sendMessage}
              disabled={!message.trim()}
              title="إرسال"
            >
              <FiSend />
            </button>
          </div>
        </div>
      )}
    </>
  );
}