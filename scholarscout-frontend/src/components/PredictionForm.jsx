import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/prediction.css";

export default function PredictionForm() {
  const navigate = useNavigate();

  const [rank, setRank] = useState("");
  const [category, setCategory] = useState("OC");
  const [gender, setGender] = useState("Male");
  const [year, setYear] = useState(2025);
  const [topN, setTopN] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!rank || isNaN(+rank)) {
      setError("Please enter a valid numeric rank");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rank: Number(rank),
          category,
          gender,
          year: Number(year),
          top_n: Number(topN),
        }),
      });

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();

      navigate("/results", {
        state: { data, rank: Number(rank) },
      });

    } catch (err) {
      setError(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="predictor-container">
      
      <form className="predictor-form" onSubmit={submit}>
        <h2>🎓 College Predictor</h2>

        <label>Rank</label>
        <input value={rank} onChange={(e) => setRank(e.target.value)} />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>OC</option>
          <option>BC-A</option>
          <option>BC-B</option>
          <option>BC-C</option>
          <option>BC-D</option>
          <option>BC-E</option>
          <option>SC</option>
          <option>ST</option>
        </select>

        <label>Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option>Male</option>
          <option>Female</option>
        </select>

        <label>Year</label>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value={2024}>2024</option>
          <option value={2025}>2025</option>
        </select>

        <label>Top Colleges</label>
        <input
          type="number"
          value={topN}
          onChange={(e) => setTopN(e.target.value)}
          min="1"
          max="20"
        />

        <button type="submit">
          {loading ? "Predicting..." : "Predict Colleges"}
        </button>

        {error && <p className="error">{error}</p>}

      </form>
      {/* BACK BUTTON */}
    <div className="back-btn-container">
      <button
        type="button"
        onClick={() => navigate("/StudentDashboard")}
        className="back-btn"
      >
        Back
      </button>
    </div>
    </div>
  );
}