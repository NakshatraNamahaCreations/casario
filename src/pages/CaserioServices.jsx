import React from "react";
import "./CaserioServices.css";

// import img1 from "../assets/woodfinished.jpg"; 
// import ce1 from "../assets/ce1.jpg"

export default function CaserioServices() {
  const services = [
    {
      title: "Interior Ceiling Solutions",
      subtitle: "Premium Offerings",
      img: "/images/interior1.png",
      bg: "#3c332f",
    },
    {
      title: "Exterior Ceiling & Soffit Systems",
      subtitle: "Premium Offerings",
      img: "/images/interior2.png",
      bg: "#350f0d6c",
    },
  ];

  return (
    <section className="caserio-service-wrapper">
      <div className="caserio-service-container">
        {services.map((item, index) => (
          <div className="service-card" key={index} style={{ background: item.bg }}>
            
            <div className="service-image-circle">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="service-text">
              <p className="service-sub">{item.subtitle}</p>
              <h3 className="service-title">{item.title}</h3>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
