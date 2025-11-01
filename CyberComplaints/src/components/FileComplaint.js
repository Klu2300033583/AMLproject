import React, { useState } from "react";

const FileComplaint = () => {
  const [complaint, setComplaint] = useState({
    title: "",
    description: "",
    category: "Cyber Bullying",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setComplaint({ ...complaint, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="form-container">
      <h2>File a Complaint</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <label>Complaint Title:</label>
          <input
            name="title"
            value={complaint.title}
            onChange={handleChange}
            required
          />

          <label>Category:</label>
          <select
            name="category"
            value={complaint.category}
            onChange={handleChange}
          >
            <option>Cyber Bullying</option>
            <option>Online Fraud</option>
            <option>Identity Theft</option>
            <option>Phishing</option>
          </select>

          <label>Description:</label>
          <textarea
            name="description"
            value={complaint.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Complaint</button>
        </form>
      ) : (
        <div className="success-message">
          ✅ Complaint Submitted Successfully!
          <p><strong>Title:</strong> {complaint.title}</p>
          <p><strong>Category:</strong> {complaint.category}</p>
          <p><strong>Description:</strong> {complaint.description}</p>
        </div>
      )}
    </div>
  );
};

export default FileComplaint;
