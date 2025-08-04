import React from "react";
import { useParams, Link } from "react-router-dom";

function CourseDetail({ courses, onProgressUpdate }) {
  const { id } = useParams();
  const courseId = parseInt(id, 10);
  const course = courses.find((c) => c.id === courseId);

  if (!course) return <p>Course not found.</p>;

  const handleProgress = () => {
    const newProgress = Math.min(course.progress + 10, 100);
    onProgressUpdate(courseId, newProgress);
  };

  return (
    <section className="course-detail">
      <Link to="/courses" className="btn back-btn">&larr; Back to Courses</Link>
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div className="video-wrapper">
        <iframe
          src={course.videoUrl}
          title={course.title}
          frameBorder="0"
          allowFullScreen
        />
      </div>

      <div className="progress-control">
        <p>Progress: {course.progress}%</p>
        <button
          onClick={handleProgress}
          disabled={course.progress === 100}
          className="btn"
        >
          Mark 10% Complete
        </button>
      </div>
    </section>
  );
}

export default CourseDetail;
