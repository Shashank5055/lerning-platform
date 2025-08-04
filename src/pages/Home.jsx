import React, { useState } from "react";
import { Link } from "react-router-dom";
import './Home.css';


// Sample popular courses data for preview
const popularCourses = [
  {
    id: 101,
    title: "Complete React Developer",
    description: "Master React hooks, Redux, and build real projects.",
    price: "$99",
  },
  {
    id: 102,
    title: "JavaScript Deep Dive",
    description: "Become a JS ninja with closures, scopes, and async.",
    price: "$79",
  },
  {
    id: 103,
    title: "Node.js Backend Mastery",
    description: "Learn REST APIs, Express, and MongoDB.",
    price: "$89",
  },
];

// Sample testimonials
const testimonials = [
  {
    id: 1,
    name: "Jessica P.",
    role: "Frontend Developer",
    feedback:
      "This platform transformed my career! The projects are practical and the community is very supportive.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 2,
    name: "Mark D.",
    role: "Software Engineer",
    feedback:
      "I loved the deep dive into React and Node.js. The instructors are clear and engaging.",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    name: "Sophia L.",
    role: "Fullstack Developer",
    feedback:
      "Progress tracking helped me stay motivated, and the certification boosted my job prospects.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

// FAQ data
const faqs = [
  {
    question: "Do I get a certificate after completion?",
    answer:
      "Yes! Upon finishing a course, you'll receive a verified certificate that you can share on LinkedIn or your resume.",
  },
  {
    question: "Can I learn at my own pace?",
    answer:
      "Absolutely! Our courses are self-paced, so you can study whenever it suits you best.",
  },
  {
    question: "Is there any free content?",
    answer:
      "Yes, we offer several free introductory courses so you can get started right away.",
  },
  {
    question: "How can I get support during my learning?",
    answer:
      "You can join our community forums or attend live Q&A sessions with instructors.",
  },
];

function Home() {
  // FAQ accordion state
  const [activeFAQ, setActiveFAQ] = useState(null);

  // Handle accordion toggle
  const toggleFAQ = (id) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Empower Your Future With Expert-Led Courses</h1>
          <p>
            Learn cutting-edge skills in web development, programming, and
            cloud technologies. Join thousands of learners accelerating their
            careers today.
          </p>
          <Link to="/courses" className="btn btn-primary">
            Browse Courses
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
            alt="learning"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose Our Platform?</h2>
        <div className="features-grid">
          <FeatureCard
            icon="🎓"
            title="Expert Instructors"
            description="Learn from industry veterans and real-world experts."
          />
          <FeatureCard
            icon="📺"
            title="Interactive Video Lessons"
            description="Engage with practical tutorials and real code demos."
          />
          <FeatureCard
            icon="📊"
            title="Progress Tracking"
            description="Track your learning journey and stay motivated."
          />
          <FeatureCard
            icon="🤝"
            title="Community Support"
            description="Join peer groups and get help anytime you need."
          />
          <FeatureCard
            icon="🏆"
            title="Certification"
            description="Get certificates to showcase your achievements."
          />
          <FeatureCard
            icon="💻"
            title="Real Projects"
            description="Build projects to apply your skills practically."
          />
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section className="popular-courses-section">
        <h2>Popular Courses</h2>
        <div className="courses-grid">
          {popularCourses.map(({ id, title, description, price }) => (
            <div key={id} className="course-preview-card">
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="course-price">{price}</p>
              <Link to={`/course/${id}`} className="btn btn-secondary">
                View Course
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <h2>What Our Students Say</h2>
        <div className="testimonials-slider">
          {testimonials.map(({ id, name, role, feedback, avatar }) => (
            <TestimonialCard
              key={id}
              name={name}
              role={role}
              feedback={feedback}
              avatar={avatar}
            />
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-accordion">
          {faqs.map(({ question, answer }, idx) => (
            <div
              className={`faq-item ${activeFAQ === idx ? "active" : ""}`}
              key={idx}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(idx)}
                aria-expanded={activeFAQ === idx}
              >
                {question}
                <span className="arrow">{activeFAQ === idx ? "▲" : "▼"}</span>
              </button>
              <div className="faq-answer">{answer}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter-section">
        <h2>Stay Updated!</h2>
        <p>Subscribe to get the latest courses and offers straight to your inbox.</p>
        <NewsletterForm />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function TestimonialCard({ name, role, feedback, avatar }) {
  return (
    <div className="testimonial-card">
      <img src={avatar} alt={`${name} avatar`} className="testimonial-avatar" />
      <p className="testimonial-feedback">"{feedback}"</p>
      <p className="testimonial-name">{name}</p>
      <p className="testimonial-role">{role}</p>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Your email address"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary">
        Subscribe
      </button>
      {submitted && <p className="thank-you-msg">Thank you for subscribing!</p>}
    </form>
  );
}

export default Home;
