import React from "react";
import "../App.css";

export default function About() {
  return (
    <div className="page-container">
      <nav className="navbar">
        <div className="logo">🎓 Scholar-Scout</div>

        <div className="nav-links">
          <span>Home</span>
          <span>About</span>
          <span>Login</span>
          <span className="nav-btn">Register</span>
        </div>
      </nav>

      <div className="about-section">
        <div className="glass-card">
          <h1>About Scholar-Scout</h1>
          <p>
            Scholar-Scout helps students explore careers, scholarships,
            and AI-based guidance in a smart way.
          </p>
        </div>
      </div>
    </div>
  );
}