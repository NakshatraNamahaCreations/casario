import React, { useState, useRef } from "react";
import "./ProductSection.css";

import { MdRoofing } from "react-icons/md";
import { LuPanelTopOpen } from "react-icons/lu";
import { GiCeilingLight, GiWindowBars } from "react-icons/gi";
import { TbSquareRotated } from "react-icons/tb";
import { RiShapesFill } from "react-icons/ri";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { PiWallBold } from "react-icons/pi";

export default function ProductSection() {
  const products = [
    {
      id: 1,
      title: "Soffit Panels",
      desc: "Soffit panels replicate the natural warmth and texture of wood while offering a durable and low-maintenance ceiling solution for modern spaces.",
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
      desc: "False ceiling panels enhance interior spaces by adding depth and elegance.",
      img: "/images/soffit2.png",
      points: [
        "Smooth refined ceiling finish",
        "Conceals wiring and lighting",
        "Improves acoustic comfort",
      ],
    },
    {
      id: 3,
      title: "Ceiling Panels",
      desc: "Ceiling panels provide a clean, modern finish for interiors.",
      img: "/images/soffit3.png",
      points: [
        "Uniform ceiling appearance",
        "Easy installation",
        "Low maintenance",
      ],
    },
    {
      id: 4,
      title: "Wood Finish Panels",
      desc: "Wood-finished panels bring warmth and elegance to interiors.",
      img: "/images/soffit4.png",
      points: [
        "Premium wood-grain texture",
        "Adds depth and warmth",
        "Durable alternative to real wood",
      ],
    },
  ];

  const [active, setActive] = useState(products[0]);

  const tabsWrapperRef = useRef(null);
  const tabRefs = useRef([]);

  const handleTabClick = (item, index) => {
  setActive(item);

  if (window.innerWidth <= 768) {
    const container = tabsWrapperRef.current;
    const tab = tabRefs.current[index];

    if (!container || !tab) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();

    const containerScrollLeft = container.scrollLeft;

    // Distance from tab center to container center
    const offset =
      tabRect.left -
      containerRect.left -
      containerRect.width / 2 +
      tabRect.width / 2;

    const targetScroll =
      containerScrollLeft + offset;

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  }
};


  return (
    <div className="product-section-wrapper">
      <div className="product-header">
        <p className="ph-subtitle">PRODUCT CATEGORIES</p>
        <h2 className="ph-title">Explore Our Premium Materials</h2>
      </div>

      <div className="product-section-container">
        {/* LEFT TABS */}
      <div className="ps-left" ref={tabsWrapperRef}>
  {products.map((item, index) => (
    <div
      key={item.id}
      ref={(el) => (tabRefs.current[index] = el)}
      className={`ps-tab ${active.id === item.id ? "active" : ""}`}
      onClick={() => handleTabClick(item, index)}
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
