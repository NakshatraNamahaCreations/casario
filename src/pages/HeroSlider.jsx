import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "./HeroSlider.css";

// ✅ Correct image imports — make sure these files exist
import slide1 from "../assets/cas1.jpg";
import slide2 from "../assets/f3.jpg";
import slide3 from "../assets/cas3.jpg";

export default function HeroSlider() {
  const slides = [slide1, slide2, slide3];

  return (
    <div className="hero-wrapper">
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 3500 }}
        effect="fade"
        loop={true}
        speed={1200}
        className="hero-swiper"
      >
        {slides.map((bg, index) => (
          <SwiperSlide key={index}>
            <div
              className="hero-bg"
              style={{ backgroundImage: `url(${bg})` }}
            ></div>

            <div className="hero-overlay"></div>

            <div className="hero-content fadeZoom">
              {/* Icon */}
           

              {/* Top Title Decoration */}
              <div className="top-border">
                <span className="border-line"></span>
                <p className="subtitle">WELCOME TO CASARIO</p>
                <span className="border-line"></span>
              </div>

              {/* Main Title */}
          <h1 className="hero-title">
  Premium <span className="accent">Ceiling</span> Designs that Elevate Your Space
</h1>

              {/* <button clasWall sName="hero-btn">Discover More</button> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
