import React, { useState } from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";
import {
  FaPhoneAlt,
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import { MdEmail, MdLocationPin } from "react-icons/md";
import logo from "../assets/caseriologo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header-wrapper">
      {/* TOP BAR */}
      <div className="header-top">
        <div className="header-top-left">
          <Link to="/">
            <img src={logo} className="header-logo" alt="Casario Logo" />
          </Link>

          <div className="desktop-only header-info-block">
            <FaPhoneAlt className="info-icon" />
            <div>
              <p className="info-label">Call anytime</p>
              <p className="info-value">+91 7090311331</p>
            </div>
          </div>

          <div className="desktop-only divider"></div>

          <div className="desktop-only header-info-block">
            <MdEmail className="info-icon" />
            <div>
              <p className="info-label">Send email</p>
              <p className="info-value">info@casariosoffitpanels.com</p>
            </div>
          </div>

           <div className="desktop-only divider"></div>

          <div className="desktop-only header-info-block">
            <MdLocationPin className="info-icon" />
            <div>
              <p className="info-label">Address</p>
              <p className="info-value">Ground Floor, No.34, 1st Main Road,<br/> Avalahalli Mysore Road, New Timber Yard Layout, Bengaluru-560029</p>
            </div>
          </div>
        </div>

        <div className="header-socials desktop-only">
          <FaTwitter />
          <FaFacebookF />
          <FaPinterestP />
          <FaInstagram />
        </div>

        {/* HAMBURGER */}
        <div className="mobile-menu-icon" onClick={() => setMenuOpen(true)}>
          <FaBars />
        </div>
      </div>

      {/* DESKTOP NAV */}
      <div className="header-bottom desktop-only">
  <div className="nav-wrapper">
    <nav className="nav-menu">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/blog">Blog</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>

    <Link to="/contact">
      <button className="appointment-btn nav-btn">
        Book Appointment
      </button>
    </Link>
  </div>
</div>


      {/* MOBILE SLIDE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-header">
          <img src={logo} alt="logo" />
          <FaTimes onClick={() => setMenuOpen(false)} />
        </div>

        <nav className="mobile-nav">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>Projects</NavLink>
          <NavLink to="/services" onClick={() => setMenuOpen(false)}>Services</NavLink>
          <NavLink to="/blog" onClick={() => setMenuOpen(false)}>Blog</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          <button className="appointment-btn mobile-btn">
            Book Appointment
          </button>
        </Link>
      </div>

      {/* OVERLAY */}
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
