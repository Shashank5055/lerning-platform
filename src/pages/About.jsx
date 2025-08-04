import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section">
      <h2>About Our E-Learning Platform</h2>

      <p>
        Our mission is to empower learners worldwide with high-quality,
        accessible education. We provide hands-on courses designed by industry
        experts to help you build real skills.
      </p>

      <div className="about-content">
        <div className="about-feature">
          <h3>Expert Instructors</h3>
          <p>
            Learn from professionals with years of experience in their fields,
            ensuring up-to-date, relevant content.
          </p>
        </div>
        <div className="about-feature">
          <h3>Interactive Learning</h3>
          <p>
            Enjoy quizzes, coding exercises, and projects that help reinforce
            your understanding.
          </p>
        </div>
        <div className="about-feature">
          <h3>Progress Tracking</h3>
          <p>
            Stay motivated with clear progress bars and milestone achievements.
          </p>
        </div>
        <div className="about-feature">
          <h3>Community Support</h3>
          <p>
            Join our forums to collaborate with fellow learners and get help
            when you need it.
          </p>
        </div>
      </div>

      <blockquote className="testimonial">
        "This platform transformed my career. The hands-on courses and support
        helped me land my dream job!"
        <cite>— Sarah L., Frontend Developer</cite>
      </blockquote>

      <p className="closing-text">
        Join thousands of learners worldwide and start your journey today!
      </p>
    </section>
  );
}

export default About;
