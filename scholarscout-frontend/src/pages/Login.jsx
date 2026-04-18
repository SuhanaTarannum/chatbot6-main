import React, { useState } from "react";
import api from "../api";
import "../styles/login.css";

export default function Login() {
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await api.post("/auth/login", form);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userId", res.data._id);

    // ✅ ADD THIS LINE (IMPORTANT)
    localStorage.setItem("studentName", res.data.name || res.data.user?.name);

    alert("Login successful!");
    window.location.href = "/profile";

  } catch (err) {
  console.log("LOGIN ERROR:", err.response?.data || err.message);
  setError(err.response?.data?.message || err.message);
}
};

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <p className="subtitle">Welcome back! Please login to your account.</p>

        <form onSubmit={handleSubmit}>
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
            Login
          </button>
        </form>

        <p className="register-text">
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </div>
  );
}
