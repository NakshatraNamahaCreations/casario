import React from "react";
import "./ContactInfo.css";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

export default function ContactInfo() {
  return (
    <section className="contact-cards-section">
      <div className="contact-cards-grid">

        {/* Email Card */}
        <div className="contact-card">
          <span className="bg-icon">
            <FaEnvelope />
          </span>

          <div className="icon-box">
            <FaEnvelope />
          </div>
          <h4>E-mail address</h4>
          <p>info@casariosoffitpanels.com</p>
        </div>

        {/* Address Card */}
        <div className="contact-card">
          <span className="bg-icon">
            <FaMapMarkerAlt />
          </span>

          <div className="icon-box">
            <FaMapMarkerAlt />
          </div>
          <h4>Our address</h4>
          <p>Ground Floor, No.34, 1st Main Road, Avalahalli Mysore Road, New Timber Yard Layout, Bengaluru-560029</p>
        </div>

        {/* Phone Card */}
        <div className="contact-card">
          <span className="bg-icon">
            <FaPhoneAlt />
          </span>

          <div className="icon-box">
            <FaPhoneAlt />
          </div>
          <h4>Call us</h4>
          <p>
            +91 7090311331 <br />
            7090311330
          </p>
        </div>

      </div>
    </section>
  );
}
