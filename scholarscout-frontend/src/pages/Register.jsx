import React, { useState } from "react";
import api from "../api";
import "../styles/login.css"; // Use the same CSS as login for consistent style

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post("/auth/register", form);

    // ✅ SAVE NAME AFTER REGISTER
    localStorage.setItem("studentName", form.name);

    alert("Registered successfully!");
    window.location.href = "/login";

  } catch (err) {
  console.log("REGISTER ERROR:", err.response?.data || err.message);
  alert(err.response?.data?.message || err.message);
}
};

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Register</h2>
        <p className="subtitle">Create a new account to get started!</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Register
          </button>
        </form>

        <p className="register-text">
          Already have an account? <a href="/login">Login here</a>
        </p>
      </div>
    </div>
  );
}
