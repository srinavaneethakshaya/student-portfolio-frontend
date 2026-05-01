import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://student-portfolio-backend-production.up.railway.app/api/manage-courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error(err));
      
  }, []);

  const handleEnroll = async (course) => {
    try {
      const response = await fetch("https://student-portfolio-backend-production.up.railway.app/api/enrollments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          courseId: course.id,
          courseCode: course.code,
          courseTitle: course.title,
          studentName: "Student",
          status: "Enrolled",
        }),
      });

      if (response.ok) {
        alert(`✅ Enrolled successfully in ${course.title}`);
      } else {
        alert("❌ Enrollment failed");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Backend endpoint not found for enrollment");
    }
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="courses-container">
      <header className="courses-header">
        <button
          className="back-btn"
          onClick={() => navigate("/student-dashboard")}
        >
          ⬅ Back
        </button>

        <h1 className="title">📚 Available Courses</h1>
        <p className="subtitle">
          Choose a course and start your learning journey 🚀
        </p>

        <input
          type="text"
          placeholder="🔍 Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />
      </header>

      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="card-top">
                <h3>{course.title}</h3>
                <span className="course-code">{course.code}</span>
              </div>

              <p className="course-desc">
                {course.description || course.desc}
              </p>

              <p style={{ fontSize: "13px", color: "#6b7280" }}>
                📂 {course.category} | 🎯 {course.level}
              </p>

              <button
                className="enroll-btn"
                onClick={() => handleEnroll(course)}
              >
                🚀 Enroll Now
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">❌ No courses found</p>
        )}
      </div>
    </div>
  );
}

export default Courses;