import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
// import CategoryIcons from "./pages/CategoryIcons"
// import ProductSection from "./pages/ProductSection"
// import AboutSection from "./pages/AboutSection"
// import FeaturedProjects from "./pages/FeaturedProjects"
// import WorkProcess from "./pages/WorkProcess"
// import CaserioServices from "./pages/CaserioServices"
// import Testimonials from "./pages/Testimonials"
// import HeroSlider from "./pages/HeroSlider"
import AboutBanner from "./About/AboutBanner";
import ProjectBanner from "./Projects/ProjectBanner";
import ServiceBanner from "./services/SericeBanner";
import BlogBanner from "./Blog/BlogBanner";
import ContactBanner from "./contact/ContactBanner";
import HomePage from "./pages/HomePage";
import ScrollToTop from "./components/ScrollToTop";

function App() {

  // ✅ Initialize AOS once
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-in-out",
      once: true,     // animation happens only once
      offset: 100,    // trigger position
    });
  }, []);

  return (
    <Router>
      <ScrollToTop/>
      <Header />

      <Routes>
        {/* HOME PAGE */}
        {/* <Route
          path="/"
          element={
            <>
              <HeroSlider />
              <CategoryIcons />
              <ProductSection />
              <AboutSection />
              <FeaturedProjects />
              <WorkProcess />
              <CaserioServices />
              <Testimonials />
            </>
          }
        /> */}

        {/* ABOUT PAGE */}
        <Route path="/" element={<HomePage/>}/>
        <Route path="/about" element={<AboutBanner />} />
        <Route path="/projects" element={<ProjectBanner />} />
        <Route path="/services" element={<ServiceBanner />} />
        <Route path="/blog" element={<BlogBanner/>}/>
        <Route path="/contact" element={<ContactBanner/>}/>
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
