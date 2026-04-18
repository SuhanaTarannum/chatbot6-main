import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/profile.css";

export default function Profile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    tenthScore: "",
    twelfthScore: "",
    interests: "",
    skills: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Load existing profile
  const loadProfile = async () => {
    try {
      const res = await api.get("/profile");
      if (res.data) {
        setForm({
          tenthScore: res.data.tenthScore || "",
          twelfthScore: res.data.twelfthScore || "",
          interests: res.data.interests?.join(", ") || "",
          skills: res.data.skills?.join(", ") || ""
        });
      }
    } catch (err) {
      console.log("No profile yet");
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  // Save profile and redirect
  const handleSubmit = async (e) => {
    e.preventDefault();

    const updated = {
      tenthScore: form.tenthScore,
      twelfthScore: form.twelfthScore,
      interests: form.interests.split(",").map((s) => s.trim()),
      skills: form.skills.split(",").map((s) => s.trim())
    };

    try {
      await api.post("/profile", updated);
      alert("Profile saved!");
      navigate("/StudentDashboard"); // redirect to StudentDashboard
    } catch (err) {
      alert("Error updating profile");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-box">
        <h2>Student Profile</h2>
        <p className="subtitle">Add your scores, interests, and skills to continue to your dashboard.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="number"
              name="tenthScore"
              placeholder="10th Score (%)"
              value={form.tenthScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="number"
              name="twelfthScore"
              placeholder="12th Score (%)"
              value={form.twelfthScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              name="interests"
              placeholder="Interests (comma-separated)"
              value={form.interests}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              name="skills"
              placeholder="Skills (comma-separated)"
              value={form.skills}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="profile-btn">Save Profile</button>
        </form>
      </div>
    </div>
  );
}
