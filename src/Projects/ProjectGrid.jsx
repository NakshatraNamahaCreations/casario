import React from "react";
import "./ProjectGrid.css";

import img34 from "../assets/34.jpg"
import img36 from "../assets/36.jpg"
import falseceiling from "../assets/falseceiling.jpg"
import imgin from "../assets/in.jpg"
import imgin1 from "../assets/in1.jpg"
import cealing from "../assets/metal-ceiling.jpg";

const projects = [
  { title: "Exterior Design", subtitle: "Room Wallsheet", image: img34 },
  { title: "Modern Interior", subtitle: "Living Room", image: img36 },
  { title: "Staircase Design", subtitle: "Wall Texture", image: falseceiling },
  { title: "Office Interior", subtitle: "Workspace", image: imgin },
  { title: "Luxury Ceiling", subtitle: "False Ceiling", image: imgin1 },
  { title: "Bedroom Design", subtitle: "Wall Panels", image: cealing },
];

export default function ProjectGrid() {
  return (
    <section className="grid-wrapper">
      <div className="grid">
        {projects.map((item, index) => (
          <div className="grid-item" key={index}>
            <img src={item.image} alt={item.title} />

            <div className="overlaycard">
              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
