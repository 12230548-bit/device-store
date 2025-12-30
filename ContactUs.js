import React, { useState } from "react";
import "./index.css";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // For now, just log the data
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      {submitted && <p className="success-msg">Thank you! We will contact you soon.</p>}
   
      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Name:
          <input className="contact-input"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your Name"
          />
        </label>
        <label>
          Email:
          <input className="contact-input"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
          />
        </label>
        <label>
          Message:
          <textarea className="contact-input"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Your message..."
            rows="5"
          />
        </label>
        <button className=" btn contact-input" type="submit">Send Message</button>
      </form>
      </div>

  );
}
