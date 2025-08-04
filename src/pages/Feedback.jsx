import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim().length < 10) {
      setError("Please enter at least 10 characters.");
      return;
    }
    setSubmitted(true);
    setError("");
    setFeedback("");
  };

  return (
    <section className="feedback-section">
      <h2>We Value Your Feedback</h2>
      <p>
        Help us improve by sharing your thoughts, suggestions, or issues.
      </p>

      {submitted && (
        <div className="success-message">
          Thank you for your feedback! We'll get back to you if necessary.
        </div>
      )}

      <form onSubmit={handleSubmit} className="feedback-form" noValidate>
        <label htmlFor="feedback-textarea" className="form-label">
          Your Feedback
        </label>
        <textarea
          id="feedback-textarea"
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          rows={6}
          required
          aria-describedby="feedback-error"
        ></textarea>
        {error && (
          <p id="feedback-error" className="error-message" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn-submit" disabled={submitted}>
          Submit Feedback
        </button>
      </form>
    </section>
  );
}

export default Feedback;
