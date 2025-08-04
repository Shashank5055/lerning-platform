import React from "react";
import "./Pricing.css";

function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "Free",
      description: "Perfect for beginners starting out",
      features: [
        "Access to all free courses",
        "Community support",
        "Limited downloads",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "$49 / month",
      description: "For serious learners wanting certificates",
      features: [
        "Access to all courses (free + paid)",
        "Certificates of completion",
        "Downloadable resources",
        "Priority support",
        "Progress tracking",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom Pricing",
      description: "Solutions tailored for businesses",
      features: [
        "Team management",
        "Custom integrations",
        "Dedicated account manager",
        "Onboarding and training",
      ],
      popular: false,
    },
  ];

  return (
    <section className="pricing-section">
      <h2>Pricing Plans</h2>
      <p className="pricing-subtitle">
        Choose a plan that fits your learning style and goals.
      </p>
      <div className="pricing-cards">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`pricing-card ${plan.popular ? "popular" : ""}`}
          >
            {plan.popular && <div className="badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <p className="plan-description">{plan.description}</p>
            <ul className="features-list">
              {plan.features.map((feature, i) => (
                <li key={i} className="feature-item">
                  ✔ {feature}
                </li>
              ))}
            </ul>
            <button className="btn-select">Select Plan</button>
          </div>
        ))}
      </div>

      <section className="faq-section">
        <h3>Frequently Asked Questions</h3>
        <details>
          <summary>Can I change my plan later?</summary>
          <p>Yes, you can upgrade or downgrade your subscription anytime.</p>
        </details>
        <details>
          <summary>Do you offer refunds?</summary>
          <p>
            We offer a 14-day money-back guarantee for Pro and Enterprise plans.
          </p>
        </details>
        <details>
          <summary>Is there a discount for students?</summary>
          <p>Yes, we offer a 20% discount for verified students.</p>
        </details>
      </section>
    </section>
  );
}

export default Pricing;
