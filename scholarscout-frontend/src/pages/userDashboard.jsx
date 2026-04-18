import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../styles/StudentDashboard.css";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/profile");
        setProfile(res.data);
      } catch (err) {
        console.log("No profile yet");
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="dashboard-container">
      <h1>🎓 Welcome to Scholar-Scout</h1>

      {!profile && (
        <div className="alert-box">
          <p>⚠️ Complete your profile to get personalized suggestions</p>
          <button onClick={() => navigate("/profile")}>
            Complete Profile
          </button>
        </div>
      )}

      <div className="cards-section">
        <div className="feature-card" onClick={() => navigate("/career")}>
          <h3>Career Path</h3>
          <p>Explore career opportunities</p>
        </div>

        <div className="feature-card" onClick={() => navigate("/scholarships")}>
          <h3>Scholarships</h3>
          <p>Find financial aid</p>
        </div>

        <div className="feature-card" onClick={() => navigate("/chat")}>
          <h3>AI Chatbot</h3>
          <p>Get career guidance</p>
        </div>

        <div className="feature-card" onClick={() => navigate("/profile")}>
          <h3>Edit Profile</h3>
          <p>Update your details</p>
        </div>
      </div>
    </div>
  );
}