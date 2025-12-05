import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="new-footer">

      <div className="footer-top">
        {/* Column 1 - Logo / Brand */}
        <div className="footer-col">
          <h2 className="footer-logo">HyCare Engineering</h2>
          <p className="footer-desc">
            Delivering quality engineering solutions with trust & excellence.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/information">Information</NavLink></li>
          </ul>
        </div>

        {/* Column 3 - Contact */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p>Email: rutujanandkhile17@gmail.com</p>
          <p>Phone: 9356371502</p>

          <div className="footer-social">
            <NavLink to="#" className="icon">🌐</NavLink>
            <NavLink to="#" className="icon">💼</NavLink>
            <NavLink to="#" className="icon">📷</NavLink>
          </div>
        </div>

        {/* Column 4 - Map */}
        <div className="footer-col">
          <h3>Location</h3>
          <div className="map-container">
            <iframe
              title="HyCare Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.116095737!2d72.74109913402129!3d19.08219783992874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630abf8a5dd%3A0xcef1e0cc0633d5c0!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} HyCare Engineering | All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
