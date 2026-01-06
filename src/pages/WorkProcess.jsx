import React from "react";
import "./WorkProcess.css";

export default function WorkProcess() {
  const steps = [
    {
      step: "01",
      title: "Request Your Service",
      desc: "Share your requirements and our team will help you choose the perfect Caserio wall or ceiling solution.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#BA0E06" strokeWidth="2">
          <rect x="10" y="14" width="44" height="36" rx="4"></rect>
          <path d="M10 24h44"></path>
          <path d="M22 34h20"></path>
          <path d="M22 42h12"></path>
        </svg>
      ),
    },
    {
      step: "02",
      title: "Meet with Our Experts",
      desc: "Our specialists guide you through materials, textures, and designs to match your space perfectly.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#BA0E06" strokeWidth="2">
          <circle cx="32" cy="20" r="10"></circle>
          <path d="M16 52c2-10 12-14 16-14s14 4 16 14"></path>
        </svg>
      ),
    },
    {
      step: "03",
      title: "Enjoy Your New Wall Look",
      desc: "Our team completes installation with precision, giving your home a premium, timeless finish.",
      icon: (
        <svg width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#BA0E06" strokeWidth="2">
          <rect x="12" y="12" width="40" height="40" rx="6"></rect>
          <circle cx="44" cy="44" r="3"></circle>
        </svg>
      ),
    },
  ];

  return (
    <section className="process-wrapper">
      <p className="process-sub">3 EASY STEPS</p>
      <h2 className="process-title">Our Work Process</h2>

      <div className="process-container">
        {steps.map((item, index) => (
          <div key={index} className="process-card">
            <div className="step-badge">{item.step}</div>

            <div className="card-content">
              <div className="line-top"></div>

              <div className="icon-area">{item.icon}</div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
