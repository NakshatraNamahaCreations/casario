import React from "react";
import "./ContactForm.css";

export default function ContactForm() {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT : CONTACT FORM */}
        <div className="contact-form-wrap">
          <span className="contact-subtitle">CONTACT US</span>
          <h2 className="contact-title">Let’s Design Your Ceiling Together</h2>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your name" />
              <input type="email" placeholder="Email address" />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Phone number" />
              <input type="text" placeholder="Subject" />
            </div>

            <textarea placeholder="Write a message"></textarea>

            <button type="submit">Send a Message</button>
          </form>
        </div>

        {/* RIGHT : GOOGLE MAP */}
        <div className="contact-map-wrap">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3736.498109567148!2d77.54280427489257!3d12.946980987366086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f5f48eceb53%3A0x88b6c6fd2036a901!2sCASARIO%20SOFFIT!5e1!3m2!1sen!2sin!4v1767677611262!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
