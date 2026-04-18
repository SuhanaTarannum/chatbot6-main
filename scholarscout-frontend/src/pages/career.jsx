import React from "react";
import "../styles/career.css";
import { Link } from "react-router-dom";

export default function Career() {
  const resources = [
    {
      title: "HackerRank",
      description: "Practice coding problems, SQL, Java, Python with challenges.",
      link: "https://www.hackerrank.com/",
    },
    {
      title: "LeetCode",
      description: "Best for DSA, interview coding rounds and company-specific questions.",
      link: "https://leetcode.com/",
    },
    {
      title: "GeeksforGeeks",
      description: "Articles for DSA, OS, DBMS, CN, Python, Java and placement topics.",
      link: "https://www.geeksforgeeks.org/",
    },
    {
      title: "CodeStudio – Coding Ninjas",
      description: "DSA roadmap, interview questions, and guided learning.",
      link: "https://www.codingninjas.com/codestudio",
    },
    {
      title: "W3Schools",
      description: "Best place to learn HTML, CSS, JS, SQL and basics of web dev.",
      link: "https://www.w3schools.com/",
    },
  ];

  const youtube = [
    {
      name: "Kunal Kushwaha",
      desc: "DSA roadmap, placement guidance, and beginner-friendly coding.",
      link: "https://www.youtube.com/@kunalkushwaha",
    },
    {
      name: "Code With Harry",
      desc: "HTML, CSS, JS, React, backend and full-stack tutorials.",
      link: "https://www.youtube.com/@CodeWithHarry",
    },
    {
      name: "Apna College",
      desc: "Java, DSA, Python, placements and internship advice.",
      link: "https://www.youtube.com/@ApnaCollegeOfficial",
    },
  ];

  return (
    <div className="career-container">
      <h1 className="career-title">🚀 Build Your Tech Career</h1>
      <p className="career-sub">
        Explore trusted resources, coding platforms, and tutorials to grow your
        skills.  
      </p>

      {/* CODING PLATFORMS */}
      <h2 className="career-section-title">💻 Coding Platforms</h2>
      <div className="career-list">
        {resources.map((res, index) => (
          <div key={index} className="career-card">
            <h3>{res.title}</h3>
            <p>{res.description}</p>
            <a href={res.link} target="_blank" rel="noreferrer">
              Visit Website →
            </a>
          </div>
        ))}
      </div>

      {/* YOUTUBE LEARNING */}
      <h2 className="career-section-title">🎥 YouTube Learning</h2>
      <div className="career-list">
        {youtube.map((yt, index) => (
          <div key={index} className="career-card">
            <h3>{yt.name}</h3>
            <p>{yt.desc}</p>
            <a href={yt.link} target="_blank" rel="noreferrer">
              View Channel →
            </a>
          </div>
        ))}
      </div>

      {/* CTA for Registration */}
      <div className="career-register-box">
        <h2>✨ Get a Personalized Career Guide</h2>
        <p>Track your progress, get custom resources, and prepare smart.</p>

        <Link to="/register" className="career-register-btn">Register Now</Link>
      </div>
    </div>
  );
}