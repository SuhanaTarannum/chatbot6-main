import React, { useState } from "react";
import "../App.css"; // keep your CSS file
import "../styles/scholarship.css";

export default function Scholarships() {
  // Track which scholarship is expanded
  const [open, setOpen] = useState(null);

  // Toggle
  const toggle = (id) => {
    setOpen(open === id ? null : id);
  };

  return (
    <div className="scholarships-container">
      <h1 className="sch-title">🎓 Available Scholarships</h1>
      <p className="sch-sub">
        Explore verified scholarships available for students in India.
      </p>

      <div className="scholarships-list">

        {/* NSF SCHOLARSHIP */}
        <div className="sch-card" onClick={() => toggle(1)}>
          <h2 className="sch-name">🌟 North South Foundation (NSF)</h2>
          <p className="sch-small">Merit-based scholarship for undergraduate students.</p>

          {open === 1 && (
            <div className="sch-details">
              <p><strong>Eligibility:</strong></p>
              <ul>
                <li>Must be pursuing UG degree</li>
                <li>Annual family income ₹90,000</li>
                <li>Good academic record</li>
              </ul>

              <p><strong>Benefits:</strong> ₹8,000 – ₹30,000 per year</p>

              <p><strong>Required Documents:</strong></p>
              <ul>
                <li>Income Certificate</li>
                <li>Bonafide Certificate</li>
                <li>Marksheets</li>
                <li>Scholarship Application Form</li>
              </ul>

              <p><strong>Official Website:</strong>  
                <a href="https://www.northsouth.org" target="_blank" rel="noreferrer">
                  www.northsouth.org
                </a>
              </p>
            </div>
          )}
        </div>

        {/* ePASS SCHOLARSHIP */}
        <div className="sch-card" onClick={() => toggle(2)}>
          <h2 className="sch-name">🏛️ Telangana ePASS</h2>
          <p className="sch-small">Government scholarship for economically weaker students.</p>

          {open === 2 && (
            <div className="sch-details">
              <p><strong>Eligibility:</strong></p>
              <ul>
                <li>Must be studying in recognized institutions</li>
                <li>Annual family income ₹2,00,000</li>
                <li>SC/ST/BC/EBC/Minority categories</li>
              </ul>

              <p><strong>Benefits:</strong></p>
              <ul>
                <li>Tuition Fee Reimbursement</li>
                <li>Maintenance charges (depend on category)</li>
              </ul>

              <p><strong>Required Documents:</strong></p>
              <ul>
                <li>Aadhar Card</li>
                <li>Caste Certificate</li>
                <li>Income Certificate</li>
                <li>Bank Passbook</li>
              </ul>

              <p><strong>Official Website:</strong>  
                <a href="https://telanganaepass.cgg.gov.in" target="_blank" rel="noreferrer">
                  telanganaepass.cgg.gov.in
                </a>
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
