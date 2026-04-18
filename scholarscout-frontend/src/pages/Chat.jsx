import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/chat.css";

export default function Chat() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const loadChat = async () => {
    try {
      const res = await api.get("/chat");
      setMessages(res.data || []);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    loadChat();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    try {
      const res = await api.post("/chat", { message: input });
      setMessages(res.data);
      setInput("");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="chat-page">

      <div className="chat-container-glass">

        {/* HEADER */}
        <div className="chat-header">
          🤖 AI Career Chat
        </div>

        {/* CHAT BOX */}
        <div className="chat-box">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`chat-message ${msg.role === "user" ? "user" : "ai"}`}
            >
              <div className="bubble">{msg.text}</div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="chat-input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your doubt..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>Send</button>
        </div>

      </div>

      {/* BACK BUTTON (BOTTOM CENTER) */}
      <div className="back-wrapper">
        <button onClick={() => navigate("/StudentDashboard")}>
          Back
        </button>
      </div>

    </div>
  );
}