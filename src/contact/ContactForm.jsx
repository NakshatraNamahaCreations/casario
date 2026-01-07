import React, { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("Something went wrong.");
      }
    } catch (err) {
      setStatus("Server error. Try again later.");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT : FORM */}
        <div className="contact-form-wrap">
          <span className="contact-subtitle">CONTACT US</span>
          <h2 className="contact-title">Let’s Design Your Ceiling Together</h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              <input name="email" value={formData.email} onChange={handleChange} placeholder="Email address" required />
            </div>

            <div className="form-row">
              <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" required />
              <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write a message"
              required
            />

            <button type="submit">Send a Message</button>

            {status && <p className="form-status">{status}</p>}
          </form>
        </div>

        {/* RIGHT : MAP */}
        <div className="contact-map-wrap">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3736.498109567148!2d77.54280427489257!3d12.946980987366086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f5f48eceb53%3A0x88b6c6fd2036a901!2sCASARIO%20SOFFIT!5e1!3m2!1sen!2sin!4v1767677611262!5m2!1sen!2sin"
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
}
