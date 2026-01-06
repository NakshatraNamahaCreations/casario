import React from "react";
import "./WhyChooseUs.css";

import bgImg from "../assets/whyban.png";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Superior Quality Materials",
      desc: "We use premium-grade wall and ceiling panels engineered for maximum durability and long-lasting performance.",
      icon: (
        <div className="gold-icon-circle">
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke="#c7a27a" strokeWidth="4">
            <polygon points="32 4 4 24 32 44 60 24 32 4" />
          </svg>
        </div>
      ),
    },
    {
      title: "Expert Craftsmanship",
      desc: "Perfect alignment, smooth finishing and high-precision installation delivered by our skilled professionals.",
      icon: (
        <div className="gold-icon-circle">
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke="#c7a27a" strokeWidth="4">
            <path d="M12 44l20-20 8 8-20 20H12z" />
          </svg>
        </div>
      ),
    },
    {
      title: "Modern Design Innovations",
      desc: "Choose from a curated selection of advanced textures, patterns and finishes designed for luxury interiors.",
      icon: (
        <div className="gold-icon-circle">
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke="#c7a27a" strokeWidth="4">
            <rect x="10" y="10" width="44" height="44" rx="6" />
          </svg>
        </div>
      ),
    },
    {
      title: "Hassle-Free Installation",
      desc: "From consultation to installation — everything is handled seamlessly with minimal disruption.",
      icon: (
        <div className="gold-icon-circle">
          <svg width="34" height="34" viewBox="0 0 64 64" fill="none" stroke="#c7a27a" strokeWidth="4">
            <circle cx="32" cy="32" r="20" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="why-wrapper-premium" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className="why-overlay-premium"></div>

      <div className="why-center-container">
        <p className="why-subtitle">WHY CHOOSE US</p>

        <h2 className="why-heading">
          We Build <span>Beautiful Spaces</span>  
          With Precision & Innovation
        </h2>

        <div className="why-grid">
          {reasons.map((item, index) => (
            <div key={index} className="why-card">
              {item.icon}
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div className="gold-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
