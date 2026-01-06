import React from "react";
import "./AboutBanner.css";
import AboutSection from "../pages/AboutSection";
import ValuesSection from "./ValuesSection";

export default function AboutBanner(){
  return (
    <>
    <section
      className="page-banner"
     
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>About Us</h1>
      </div>
    </section>
    <AboutSection/>
    <ValuesSection/>
    </>
  );
};


