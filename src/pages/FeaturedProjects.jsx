import React, { useState } from "react";
import "./FeaturedProjects.css";

// IMPORT IMAGES
import img1 from "../assets/whyban.png";
import img2 from "../assets/in1.jpg";
import img3 from "../assets/woodfinished.jpg";
import img4 from "../assets/metal-ceiling.jpg";

export default function FeaturedProjects() {
  const projects = [
{
  title: "False Ceiling Design",
  img: img1,
 desc: "False ceiling panels enhance interiors with a refined and modern ceiling finish. They help conceal lighting, wiring, and services while adding depth and elegance to the space. Designed for durability and visual comfort, they create a well-balanced and premium ceiling experience."
},
{
  title: "Soffit Ceiling Design",
  img: img2,
  desc: "Soffit ceiling panels are designed for exterior and semi-outdoor ceilings such as balconies and porches. They offer a refined wood-textured finish while protecting the ceiling from moisture and weather exposure. Durable and low-maintenance, they ensure long-lasting performance with a premium look."
}
,
{
  title: "Ceiling Panels",
  img: img3,
  desc: "Ceiling panels offer a modern and uniform ceiling finish for interior spaces. They enhance visual appeal while providing a practical solution for creating clean, well-structured ceilings. Designed for easy installation and durability, they are ideal for both residential and commercial environments."
},

    {
  title: "Room Interior Ceiling",
  img: img4,
  desc: "Room interior ceiling panels enhance the overall ambience of living spaces with a refined and modern finish. They help create a balanced look while seamlessly integrating lighting and design elements. Crafted for durability and comfort, they add elegance to everyday interiors."
}
  ];

  const [activeBg, setActiveBg] = useState(img1);
  

  return (
    <section
      className="featured-wrapper"
      style={{ backgroundImage: `url(${activeBg})` }}
    >
      <div className="title-container">
        <h2 className="featured-title">Featured Projects</h2>
      </div>

      <div className="featured-columns">
        {projects.map((item, index) => (
          <div
            key={index}
            className="featured-column"
            onMouseEnter={() => setActiveBg(item.img)}
          >
            {/* Bottom Bar — Always Visible */}
            <div className="bottom-title-bar">
              <p className="bar-category">{item.category}</p>
              <h3 className="bar-title">{item.title}</h3>
            </div>

            {/* Full Overlay — Visible Only on Hover */}
            <div className="hover-overlay">
              <p className="col-category">{item.category}</p>
              <h3 className="col-title">{item.title}</h3>
              <p className="col-desc">{item.desc}</p>
              <button className="col-btn">View More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
