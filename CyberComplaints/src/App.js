import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import FileComplaint from "./components/FileComplaint";
import ComplaintList from "./components/ComplaintList";
import AdminDashboard from "./components/AdminDashboard";
import "./styles.css";

function App() {
  return (
    <Router>
      <div className="background-img"></div>
      <div style={{ padding: "20px" }}>
        <h1>⚡ CyberComplaints Portal</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/file">File Complaint</Link>
          <Link to="/complaints">My Complaints</Link>
          <Link to="/admin">Admin</Link>
        </nav>

        <Routes>
          <Route path="/" element={<div className="form-container"><h2>Welcome to the Cyber Complaints Portal 🚔</h2><p>Securely report and track cybercrime incidents online.</p></div>} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/file" element={<FileComplaint />} />
          <Route path="/complaints" element={<ComplaintList />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
