import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminFeedback.css";

function StudentFeedback() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    student: "",
    regNo: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://student-portfolio-backend-production.up.railway.app/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student: form.student,
          regNo: form.regNo,
          email: form.email,
          message: form.message,
          date: new Date().toISOString().split("T")[0],
          status: "Pending",
          reply: "",
        }),
      });

      if (response.ok) {
        alert("✅ Feedback submitted successfully");

        setForm({
          student: "",
          regNo: "",
          email: "",
          message: "",
        });
      } else {
        alert("❌ Feedback submission failed");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Backend not connected");
    }
  };

  return (
    <div className="feedback-wrapper">
      <button onClick={() => navigate("/student-dashboard")}>⬅ Back</button>

      <h1 className="title">💬 Give Feedback</h1>

      <div className="feedback-card" style={{ maxWidth: "600px", margin: "auto" }}>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="student"
            placeholder="Your Name"
            value={form.student}
            onChange={handleChange}
            required
          />

          <br /><br />

          <input
            type="text"
            name="regNo"
            placeholder="Register Number"
            value={form.regNo}
            onChange={handleChange}
            required
          />

          <br /><br />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <br /><br />

          <textarea
            name="message"
            placeholder="Write your feedback..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <br /><br />

          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
}

export default StudentFeedback;