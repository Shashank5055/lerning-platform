import React from "react";
import { Link } from "react-router-dom";
import "./Courses.css";

const courses = [
  {
    id: 1,
    title: "React Basics",
    description: "Learn the fundamentals of React.js",
    progress: 20,
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Deep dive into advanced JS concepts",
    progress: 50,
  },
  {
    id: 3,
    title: "Fullstack Web Development",
    description: "Build web apps with React and Node.js",
    progress: 10,
  },
  {
    id: 4,
    title: "Python for Data Science",
    description: "Learn Python with focus on data analysis",
    progress: 0,
  },
  {
    id: 5,
    title: "Machine Learning A-Z",
    description: "Hands-on machine learning with real projects",
    progress: 75,
  },
  {
    id: 6,
    title: "UI/UX Design Basics",
    description: "Design beautiful and user-friendly interfaces",
    progress: 40,
  },
  {
    id: 7,
    title: "Docker & Kubernetes",
    description: "Master containerization and orchestration",
    progress: 0,
  },
  {
    id: 8,
    title: "AWS Cloud Practitioner",
    description: "Learn cloud fundamentals on AWS platform",
    progress: 30,
  },
];

function Courses() {
  return (
    <section className="courses-section">
      <h2>Our Courses</h2>
      <div className="courses-grid">
        {courses.map(({ id, title, description, progress }) => (
          <Link to={`/course/${id}`} key={id} className="course-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
                aria-label={`Progress: ${progress}%`}
              />
            </div>
            <p className="progress-text">{progress}% completed</p>
            <button className="enroll-btn">View Course</button>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Courses;
