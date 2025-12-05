import React from "react";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // dito mo lalagay logic (API / email service) in the future
    alert("Thank you! We received your message.");
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <div className="contact-header">
          <h2>Contact us</h2>
          <p>
            Got a question about your order or our products? Send us a message
            and we’ll get back to you shortly.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Your email</label>
            <input
              id="email"
              type="email"
              className="form-control-modern"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              className="form-control-modern"
              placeholder="Tell us how we can help you"
              rows="5"
              required
            ></textarea>
          </div>

          {/* Extra row */}
          <div className="contact-meta">
            <span>Average response time: within 24 hours</span>
          </div>

          <button type="submit" className="btn-contact-submit">
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}
