import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaArrowUp, FaWhatsapp } from "react-icons/fa";
import logo from "../assets/caseriologo.png";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* TOP NEWSLETTER BAR */}
      {/* <div className="newsletter-section">
        <div className="newsletter-container">
          <div>
            <h2>Join Our Newsletter</h2>
            <p>Stay updated with new collections, materials, and design inspiration.</p>
          </div>

          <div className="newsletter-input">
            <input type="text" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div> */}

      {/* MAIN FOOTER */}
      <footer className="footer">
        <div className="footer-container">

          {/* ABOUT CASERIO */}
          <div className="footer-col">
            <img src={logo} alt="Logo" className="footer-logo" />
            <p className="footer-text">
              Caserio provides premium wall, ceiling, and interior material solutions 
              crafted for modern living. Our products bring durability, style, and 
              timeless aesthetics to every space.
            </p>

            <div className="social-icons">
              <FaTwitter />
              <FaFacebookF />
              <FaPinterestP />
              <FaInstagram />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
             
              <li className="mb-3"><Link to="/about"> About Us</Link></li>
              <li className="mb-3"><Link to="/projects">Projects </Link></li>
              <li className="mb-3"><Link to="/services"> Services</Link></li>
              <li className="mb-3"><Link to="/blog">Blog</Link></li>
               <li className="mb-3"><Link to="/contact"> Contact </Link></li>
             
            </ul>
          </div>

          {/* MATERIALS */}
          <div className="footer-col">
            <h3>Materials</h3>
            <ul>
              <li>Soffit Panels</li>
              <li>Wall Panels</li>
              <li>Ceiling Panels</li>
              <li>Exterior Cladding</li>
              <li>Wood Texture Sheets</li>
              <li>Decorative Profiles</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-col">
            <div class="contact-block">
  <h3>Contact Us</h3>

  <p class="contact-label">Customer Care</p>

  <a href="tel:+917090311331" class="contact-phone">
    +91 70903 11331
  </a>

  <a href="tel:+917090311330" class="contact-phone">
    +91 70903 11330
  </a>
</div>

            <a href="mailto:info@casariosoffitpanels.com"><strong>Email:</strong><br />info@casariosoffitpanels.com</a>
            <p><strong>Office Address:</strong><br />Ground Floor, No.34, 1st Main Road, Avalahalli Mysore Road, New Timber Yard Layout, Bengaluru-560029</p>
          </div>

        </div>

        <p className="footer-bottom">© {new Date().getFullYear()} Caserio. All Rights Reserved.</p>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/917906908942"
        className="whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
      </a>

      {/* BACK TO TOP BUTTON */}
      <button className="back-to-top" onClick={scrollToTop}>
        <FaArrowUp />
      </button>
    </>
  );
}
