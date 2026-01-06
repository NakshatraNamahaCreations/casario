import React from "react";
import "./ValuesSection.css";
import { FaHome, FaCouch, FaCube, FaArrowUp, FaBullseye, FaCogs, FaGripLines, FaLightbulb } from "react-icons/fa";
import { FaBarsProgress } from "react-icons/fa6";

const values = [
  {
    title: "Our Vision",
    desc:
      "Architectural designs that balance aesthetics, interior, function and innovative thinking.",
    icon: <FaBullseye />,
  },
  {
    title: "Our Mission",
    desc:
      "We create elegant, functional interiors that reflect your lifestyle and personal taste.",
    icon: <FaCogs />,
  },
  {
    title: "Our Value",
    desc:
      "High-quality 3D modelling solutions for architecture, interiors, exterior and products.",
    icon: <FaLightbulb />,
  },
];

const ValuesSection = () => {
  return (
    <section className="values-section">
      <div className="values-overlay">
        <div className="values-grid">
          {values.map((item, index) => (
            <div className="values-card" key={index}>
              <div className="values-icon">{item.icon}</div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <div className="arrow-icon">
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 19V5M12 5L6 11M12 5L18 11"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
