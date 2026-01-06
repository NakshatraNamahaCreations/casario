import React from "react";
import "./ServicesOffers.css";

import resImg from "../assets/residential.jpg";
import comImg from "../assets/commercial.jpg";

export default function ServicesOffers() {
  const services = [
    {
      title: "Residential Wallpapers & Painting",
      subtitle: "Services We’re Offering",
      img: resImg,
      bg: "#3c332f",
    },
    {
      title: "Commercial Wallpapers & Painting",
      subtitle: "Services We’re Offering",
      img: comImg,
      bg: "#9a735b",
    },
  ];

  return (
    <section className="offer-wrapper">
      <div className="offer-container">
        {services.map((item, index) => (
          <div className="offer-card" key={index} style={{ background: item.bg }}>
            
            <div className="offer-image-circle">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="offer-text">
              <p className="offer-sub">{item.subtitle}</p>
              <h3 className="offer-title">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
