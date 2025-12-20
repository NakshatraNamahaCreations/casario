import React from "react";
import "./Header.css";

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
          <img src={logo} className="header-logo" alt="Casario Logo" />

          <div className="header-info-block">
            <FaPhoneAlt className="info-icon phone" />
            <div>
              <p className="info-label">Call anytime</p>
              <p className="info-value">+91 79069 08942</p>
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
              <p className="info-label">Bangalore</p>
              <p className="info-value">Bangalore</p>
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
          <a className="active">Home</a>
          <a>About</a>
          <a>Projects</a>
          <a>Services</a>
          <a>Blog</a>
          <a>Contact</a>
        </nav>

        <div className="right-actions">
          
          <button className="appointment-btn">Book Appointment</button>
        </div>
      </div>
    </header>
  );
}
