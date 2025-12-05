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

      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:hycareengineering23@gmail.com">
          hycareengineering23@gmail.com
        </a>
      </p>

      <p>
        <strong>Mobile:</strong>{" "}
        <a href="tel:8975275589">8975275589</a>
      </p>

      <p>
        <strong>Alternate:</strong>{" "}
        <a href="tel:8605659955">8605659955</a>
      </p>

      <p>
        <strong>Work Hours:</strong> Mon – Sat | 10 AM – 6 PM
      </p>

      <p>
        <strong>Location:</strong> Pune, Maharashtra
      </p>

      <div className="footer-social">
        <a
          href="https://your-website.com"
          target="_blank"
          rel="noopener noreferrer"
          className="icon"
        >
          🌐
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="icon"
        >
          💼
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="icon"
        >
          📷
        </a>
      </div>
    </div>


        {/* Column 4 - Map */}
        <div className="footer-col">
          <h3>Location</h3>
          <div className="map-container">
            {/* <iframe
              title="HyCare Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.116095737!2d72.74109913402129!3d19.08219783992874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630abf8a5dd%3A0xcef1e0cc0633d5c0!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
            ></iframe> */}
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3
            !1d3780.6689494651414!2d73.8332901749658!3d18.633954182481713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b870d28c0baf%3A0x41ccb4c57859ed15!2s3%2C%20J%20Block%2C%20S%20Block%2C%20MIDC%2C%20Bhosari%2C%20Pune%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411026!5e0!3m2!1sen!2sin!4v1764945000817!5m2!1sen!2sin"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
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
