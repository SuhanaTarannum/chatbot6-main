import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

import "../styles/StudentDashboard.css";

export default function StudentDashboard() {
  const studentName = localStorage.getItem("studentName") || "Student";
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("studentName");
  localStorage.removeItem("userId");

  navigate("/login");
};

  const loadProfile = async () => {
    try {
      const res = await api.get("/profile");
      if (res.data) {
        setProfile(res.data);
      }
    } catch (err) {
      console.log("No profile found.");
      navigate("/profile");
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  if (!profile) return <p>Loading Dashboard...</p>;

  return (
  <div className="dashboard-container">

    {/* HEADER */}
    <header className="dashboard-header">
  <h2 className="welcome-text">
    Welcome <span className="student-name">{studentName}</span>
  </h2>

  <p>Your personalized AI career guide dashboard</p>

  <button className="logout-btn" onClick={handleLogout}>
    Logout
  </button>
</header>

    {/* TOP SECTION (PROFILE) */}
    <section className="career-guide">
      <div className="career-cards">

        <div className="career-cards">

        <div className="career-card">
          <h3>🎯 Career Guide</h3>
          <p>
            Based on your profile, explore AI, Web Development, Data Science,
            and Competitive Programming.
          </p>
        </div>

        <div className="career-card">
          <h3>📚 Skill Enhancement</h3>
          <p>
            Improve your skills using coding practice, projects, and online courses.
          </p>
        </div>

        <div className="career-card" onClick={() => navigate("/college-prediction")}>
  <h3>🏫 College Prediction</h3>
  <p>
    Based on your rank and category, explore best-fit colleges.
  </p>
</div>

      </div>

      </div>
    </section>

    {/* 👇 AI CHATBOT CENTER (IMPORTANT PART) */}
    <div className="chat-center">
      <div className="feature-card" onClick={() => navigate("/Chat")}>
        <span className="card-icon">🤖</span>
        <h3>AI Chatbot</h3>
        <p>Get personalized career guidance</p>
        <button className="card-btn">Start Chat</button>
      </div>
    </div>


  </div>
);
}