import React from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";
import {
  FaSearch,
  FaPhoneAlt,
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
} from "react-icons/fa";

import { IoLocationOutline } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

import logo from "../assets/caseriologo.png";

export default function Header() {
  return (
    <header className="header-wrapper">

      {/* TOP CONTACT BAR */}
      <div className="header-top">
        <div className="header-top-left">
          <Link to="/">
          <img src={logo} className="header-logo" alt="Casario Logo" />
          </Link>

          <div className="header-info-block">
            <FaPhoneAlt className="info-icon phone" />
            <div>
              <p className="info-label">Call anytime</p>
              <p className="info-value">+91 7090311331<br/>7090311330 </p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="header-info-block">
            <MdEmail className="info-icon" />
            <div>
              <p className="info-label">Send email</p>
              <p className="info-value">caserio@gmail.com</p>
            </div>
          </div>

          <div className="divider"></div>

          <div className="header-info-block">
            <IoLocationOutline className="info-icon" />
            <div>
              <p className="info-label">Location</p>
              <p className="info-value">Ground Floor, No.34, 1st Main Road, <br/>Avalahalli Mysore Road, New Timber Yard Layout, Bengaluru-560029</p>
            </div>
          </div>
        </div>

        <div className="header-socials">
          <FaTwitter />
          <FaFacebookF />
          <FaPinterestP />
          <FaInstagram />
        </div>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <div className="header-bottom">
        <nav className="nav-menu">
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
  Home
</NavLink>

<NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
  About
</NavLink>

<NavLink to="/projects" className={({ isActive }) => isActive ? "active" : ""}>
  Projects
</NavLink>

<NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>
  Services
</NavLink>

<NavLink to="/blog" className={({ isActive }) => isActive ? "active" : ""}>
  Blog
</NavLink>

<NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
  Contact
</NavLink>

        </nav>

        <div className="right-actions">
          
          <button className="appointment-btn">Book Appointment</button>
        </div>
      </div>
    </header>
  );
}
