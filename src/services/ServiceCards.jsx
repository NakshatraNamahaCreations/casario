// import React from "react";
// import "./servicesCards.css";
// import img36 from "../assets/36.jpg"
// import cieling1 from "../assets/cieling1.jpg"
// import wooden from "../assets/woodfinished.jpg"
// import falseceiling from "../assets/falseceiling.jpg"
// import img35 from "../assets/35.jpg"
// import metalceiling from "../assets/metal-ceiling.jpg"

// const servicess = [
//   {
//     title: "False Ceiling Design",
//     desc: "Custom designs for living rooms, bedrooms, offices, and lobbies",
//     image:
//       falseceiling,
//   },
//   {
//     title: "Gypsum Ceiling Works",
//     desc: "Designer gypsum ceilings with curves, layers, and patterns",
//     image:
//       cieling1,
//   },
//   {
//     title: "Wooden Ceiling & Paneling",
//     desc: "Natural wood and engineered wood ceilings",
//     image:
//       wooden,
//   },
//    {
//     title: "Customized Ceiling Designs",
//     desc: "Bespoke ceiling concepts tailored to interior themes",
//     image:
//      img36,
//   },
//   {
//     title: "Grid & Modular Ceiling Systems",
//     desc: "Easy access for electrical and HVAC maintenance",
//     image:
//       img35,
//   },
//    {
//     title: "Metal Ceiling Systems",
//     desc: "Ideal for commercial spaces, malls, hospitals, and airports",
//     image:
//       metalceiling,
//   },
// ];

// const animations = [
//   "fade-right",
//   "fade-up",
//   "fade-left",
//   "fade-right",
//   "fade-down",
//   "fade-left",
// ];

// export default function servicesCards() {
//   return (
//     <section className="services-section">
//       <div className="services-grid">
//         {servicess.map((item, index) => (
//           <div
//             className="services-card"
//             key={index}
//             data-aos={animations[index % animations.length]}
//             data-aos-delay={index * 120}
//           >
//             <img src={item.image} alt={item.title} />

//             <div className="services-overlay">
//               <div className="services-content">
//                 <h3>{item.title}</h3>
//                 <span className="line"></span>
//                 <p>{item.desc}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React from "react";
import "./ServicesCards.css";
import { FaBorderAll, FaCity, FaCouch, FaTree } from "react-icons/fa";
import img36 from "../assets/36.jpg"
import cieling1 from "../assets/cieling1.jpg"
import wooden from "../assets/woodfinished.jpg"
import falseceiling from "../assets/falseceiling.jpg"
import img35 from "../assets/35.jpg"
import metalceiling from "../assets/metal-ceiling.jpg"




const types = [
  {
    title: "False Ceiling Design",
    desc: "Custom designs for living rooms, bedrooms, offices, and lobbies",
    image: "/images/chandelier.png",
    bg: falseceiling,
  },
  {
    title: "Gypsum Ceiling Works",
    desc: "Designer gypsum ceilings with curves, layers, and patterns",
    image: "/images/ceiling-lamp.png",
    bg: cieling1,
  },
  {
    title: "Wooden Ceiling & Paneling",
    desc: "Natural wood and engineered wood ceilings",
    image: "/images/chandelier.png",
    bg: wooden,
  },
   {
    title: "Customized Ceiling Designs",
    desc: "Bespoke ceiling concepts tailored to interior themes",
    image: "/images/ceiling-lamp.png",
    bg: img36,
  },
   {
    title: "Grid & Modular Ceiling Systems",
    desc: "Easy access for electrical and HVAC maintenance",
    image: "/images/chandelier.png",
    bg: img35,
  },
  {
     title: "Metal Ceiling Systems",
    desc: "Ideal for commercial spaces, malls, hospitals, and airports",
    image: "/images/ceiling-lamp.png",
    bg: metalceiling,
  },
];

export default function ServiceCards() {
  return (
    <section className="types-section">

      <div className="types-grid">
        {types.map((service, index) => (
          <div className="types-card" key={index}>
            {/* Sliding Background */}
            <div
              className="types-bg"
              style={{ backgroundImage: `url(${service.bg})` }}
            ></div>

            {/* Content */}
            <div className="types-content">
       <span className="types-icon">
  <img src={service.image} alt={service.title} />
</span>

              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <span className="types-arrow">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
