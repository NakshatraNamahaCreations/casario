import React, { useState } from "react";
import "./ProductSection.css";

// import img1 from "../assets/soffit.jpg";

import img2 from "../assets/falseceiling.jpg";
import img3 from "../assets/cealing.jpg";
import img4 from "../assets/woodfinished.jpg";

export default function ProductSection() {
  const products = [
{
  id: 1,
  title: "Soffit Panels",
  desc: "Soffit panels replicate the natural warmth and texture of wood while offering a durable and low-maintenance ceiling solution for modern spaces. Designed for exterior and semi-outdoor ceilings, they combine style with long-lasting performance.",
  img: "/images/soffit1.png",
  points: [
    "Natural wood-inspired texture with refined finish",
    "Ideal for balcony, porch, and exterior ceilings",
    "Advanced interlocking system for quick installation",

  ],
},
    {
      id: 2,
  title: "False Ceiling Panels",
  desc: "False ceiling panels enhance interior spaces by adding depth, elegance, and a clean architectural finish. Designed for modern living environments, they seamlessly conceal wiring while improving overall visual appeal and comfort.",
  img: "/images/soffit2.png",
  points: [
    "Smooth and refined ceiling finish for interiors",
    "Helps conceal lighting, wiring, and HVAC systems",
    "Enhances acoustic comfort and indoor aesthetics",
    
  ],
    },
    {
      id: 3,
  title: "Ceiling Panels",
  desc: "Ceiling panels provide a clean, modern finish while enhancing the overall look and comfort of interior spaces. Designed for versatility, they offer a practical and stylish solution for creating uniform and visually appealing ceilings.",
  img: "/images/soffit3.png",
  points: [
    "Smooth and consistent ceiling appearance",
    "Quick and easy installation with minimal maintenance",
    "Enhances interior aesthetics and spatial balance",

  ],
    },
    {
      id: 4,
     title: "Wood Finish Panels",
  desc: "Wood-finished ceiling panels bring the warmth and elegance of natural wood into modern interiors while offering a durable and low-maintenance solution. They create a rich visual texture that enhances the overall ambience of any space.",
  img: "/images/soffit4.png",
  points: [
    "Natural wood-grain texture with premium finish",
    "Adds warmth and depth to interior ceilings",
    "Durable, low-maintenance alternative to real wood",

  ],
    },
  ];

  const [active, setActive] = useState(products[0]);

  return (
    <div className="product-section-wrapper">
      {/* HEADING */}
      <div className="product-header">
        <p className="ph-subtitle">PRODUCT CATEGORIES</p>
        <h2 className="ph-title">Explore Our Premium Materials</h2>
      </div>

      <div className="product-section-container">
        {/* LEFT TABS */}
        <div className="ps-left">
          {products.map((item) => (
            <div
              key={item.id}
              className={`ps-tab ${active.id === item.id ? "active" : ""}`}
              onClick={() => setActive(item)}
            >
              {item.title}
              <div className="right-line"></div>
            </div>
          ))}
        </div>

        {/* CENTER IMAGE */}
        <div className="ps-center">
          <div className="ps-circle">
            <img src={active.img} alt={active.title} className="ps-img" />
            <div className="ps-inner-border"></div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="ps-right">
          <h1 className="ps-heading">{active.title}</h1>
          <p className="ps-desc">{active.desc}</p>

          <ul className="ps-points">
            {active.points.map((p, idx) => (
              <li key={idx}>{p}</li>
            ))}
          </ul>

          <button className="ps-btn">Learn More</button>
        </div>
      </div>
    </div>
  );
}
