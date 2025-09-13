import React, { useState } from "react";
// import "./JobForm.css"; // import CSS

export default function JobForm() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Job Added: ${title} at ${company}`);
    setTitle("");
    setCompany("");
  };

  return (
    <div className="jobform-wrapper">
      <h2 className="form-title">Add a Job</h2>
      <form onSubmit={handleSubmit} className="job-form">
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
          required
        />
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="form-input"
          required
        />
        <button type="submit" className="form-button">
          Submit
        </button>
      </form>
    </div>
  );
}
