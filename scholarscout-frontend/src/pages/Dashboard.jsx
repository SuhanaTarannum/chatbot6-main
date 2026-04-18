import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";


export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      {/* Navbar */}
      <nav className="navbar">
  <div className="logo">🎓 Scholar-Scout</div>

  <div className="nav-links">
    <span className="nav-item" onClick={() => navigate("/")}>Home</span>
    <span className="nav-item" onClick={() => navigate("/about")}>About</span>
    <span className="nav-item" onClick={() => navigate("/login")}>Login</span>
    <span className="nav-item" onClick={() => navigate("/register")}>
      Register
    </span>
  </div>
</nav>

      {/* Cards Section */}
      <div className="cards-section">

        {/* Career */}
        <div className="feature-card" onClick={() => navigate("/career")}>
          <span className="card-icon">🎯</span>
          <h3>Career Path</h3>
          <p>Discover career opportunities aligned with your skills.</p>
          <button className="card-btn">Explore Careers</button>
        </div>


        {/* Scholarships */}
        <div className="feature-card" onClick={() => navigate("/scholarships")}>
          <span className="card-icon">🎓</span>
          <h3>Scholarships</h3>
          <p>Explore eligible scholarships & financial aid.</p>
          <button className="card-btn">View Scholarships</button>
        </div>
        
       {/* About Us */}
<div className="feature-card" onClick={() => navigate("/about")}>
  <span className="card-icon">💖</span>
  <h3>About Us</h3>
  <p>Discover who we are and how we help students grow.</p>
  <button className="card-btn">Know More</button>
</div>

      </div>
    </div>
  );
}
