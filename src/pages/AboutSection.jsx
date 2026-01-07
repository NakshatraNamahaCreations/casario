import React from "react";
import "./AboutSection.css";
import aboutImg from "../assets/cas3.jpg"; // replace with your image
import { Link } from "react-router-dom";

export default function AboutSection() {
  return (
    <section className="about-wrapper">
      <div className="about-container">

        {/* Left Block */}
        <div className="about-left">
          <h4 className="sub-title">ABOUT US</h4>
         <h1 className="main-titles">
  Crafting  <span className="highlight-red">Timeless Spaces</span> Through Natural Design Innovation
</h1>


          {/* Highlight Box */}
          <div className="highlight-box">
        <h2>
  15 years<br />of Experience
</h2>
<p>
  At Casario, we specialize exclusively in ceiling solutions that combine refined design with long-lasting performance. Drawing inspiration from natural textures and modern architectural needs, our ceiling panels are crafted to enhance both interior and exterior ceilings with durability, precision, and timeless visual appeal.
</p>
<Link to="/about">
            <button style={{paddingLeft:'30px',paddingRight:'30px',paddingTop:'10px',paddingBottom:"10px", zIndex:4}}>READ MORE</button>
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="about-right">
          <img src={aboutImg} alt="Caserio Interior" />
        </div>
      </div>

      {/* Bottom Services */}
      <div className="about-services">
        <div className="service-item">
          <h3>01</h3>
          <span>Premium  Ceiling<br/> Solutions</span>
        </div>

        <div className="service-item">
          <h3>02</h3>
          <span>Modern Ceiling <br/>Design Systems</span>
        </div>

        <div className="service-item">
          <h3>03</h3>
          <span>Durable Architectural <br/>Ceiling Panels</span>
        </div>
      </div>
    </section>
  );
}
