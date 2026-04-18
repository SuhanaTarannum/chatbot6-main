import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Scholarships from "./pages/scholarships";  // ✔ Correct import
import Career from "./pages/career"; 
import Chat from "./pages/Chat";
import Results from "./pages/results";
import UserDashboard from "./pages/userDashboard";
import "./App.css";


import StudentDashboard from "./pages/StudentDashboard";
import PredictionForm from "./components/PredictionForm";
import Predictor from "./pages/predictor";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/scholarships" element={<Scholarships />} /> {/* ✔ WORKING */}
        <Route path="/StudentDashboard" element={<StudentDashboard/>}/>
<Route path="/dashboard" element={<userDashboard />} />
        <Route path="/career" element={<Career />} />
        <Route path="/results" element={<Results />} />
<Route path="/chat" element={<Chat />} />
<Route path="/college-prediction" element={<Predictor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
