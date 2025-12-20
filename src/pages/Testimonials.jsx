import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Testimonials.css";

export default function Testimonials() {
  const testimonials = [
    {
    text: "Caserio ceiling panels completely transformed my living room ceiling. The wood-finish looks elegant and the installation was smooth and hassle-free. The ceiling now feels more refined and premium than before.",
    name: "Priya Nair",
    role: "Homeowner",
    img: "/images/woman.png"
  },
  {
    text: "I installed Caserio’s soffit panels for my balcony ceiling and the result is outstanding. The texture looks premium, it requires very little maintenance, and it has performed well even in humid conditions.",
    name: "Manjunath R",
    role: "Customer",
    img: "/images/man (1).png"
  },
  {
    text: "As an architect, I prefer ceiling materials that balance design and durability. Caserio’s ceiling and soffit panels are easy to install, lightweight, and deliver a clean, sophisticated ceiling finish for my projects.",
    name: "Shilpa Rao",
    role: "Architect",
      img: "/images/woman.png"
  },
  {
    text: "We used Caserio ceiling panels across multiple areas of our showroom, and the final result looks premium and well-finished. The interlocking system made ceiling installation fast and efficient.",
    name: "Rakesh Verma",
    role: "Business Owner",
    img: "/images/man (1).png"
  },
  {
    text: "Compared to traditional wooden ceilings, Caserio panels are far more practical. They are easy to maintain, resistant to moisture, and the ceiling finish has remained flawless over time.",
    name: "Kavitha S",
    role: "Customer",
      img: "/images/woman.png"
  }
  ];

  return (
    <div className="testimonial-section">
      <div className="left-content">
        <p className="small-title">TESTIMONIALS</p>
        <h2 style={{fontSize:'46px'}}>What Our Customers Say?</h2>
        <p className="desc">
          Discover how our products bring lasting value and stunning aesthetics to every project.
        </p>
      </div>

      <div className="right-carousel">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          autoplay={{ delay: 3000 }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <div className="quote-icon">“</div>

                <p className="testimonial-text">{item.text}</p>

                <div className="card-footer">
                  <img src={item.img} className="profile" alt="customer" />
                  <div>
                    <h4 className="customer-name">{item.name}</h4>
                    <p className="customer-role">{item.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
