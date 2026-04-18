import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/results.css";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const results = location.state?.data || location.state || [];
  const userRank = location.state?.rank || 0;

  const sorted = [...results].sort(
    (a, b) => a.closing_rank - b.closing_rank
  );

  return (
    <div className="results-container">

      <h1 className="results-title">
        🔮 Top Predicted Colleges
      </h1>

      <div className="results-list">
        {sorted.map((r, idx) => {
          const isBest = idx === 0;

          const minRank = sorted[0].closing_rank;
          const maxRank = sorted[sorted.length - 1].closing_rank;

          let matchPercent =
            maxRank === minRank
              ? 90
              : Math.round(
                  100 -
                    ((r.closing_rank - minRank) /
                      (maxRank - minRank)) *
                      70
                );

          matchPercent = Math.max(30, Math.min(100, matchPercent));

          return (
            <div
              key={idx}
              className={`result-card ${
                isBest ? "best-card" : ""
              }`}
            >
              <div className="card-left">
                {isBest && (
                  <div className="best-tag">🥇 Best Choice</div>
                )}

                <div className="branch">{r.branch}</div>
                <div className="college">{r.college}</div>

                <div className="match">
                  🎯 {matchPercent}% Match
                </div>
              </div>

              <div className="card-right">
                <div className="closing-label">
                  Closing Rank
                </div>
                <div className="closing-value">
                  {r.closing_rank}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="back-btn-container">
        <button onClick={() => navigate("/college-prediction")}>
          Back
        </button>
      </div>
    </div>
  );
}