import React from "react";
import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faTwitter,
  faFacebook,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <div className="footer-logo">
            {/* Add your logo here */}
            <img src="images/newLogo.png" alt="logo" />
            <h3>AS-Tech</h3>
          </div>

          <p className="footer-copy">
            Copyright © 2026 AS-Tech. <br />
            All rights reserved
          </p>

          <div className="footer-socials">
            <span><FontAwesomeIcon icon={faInstagram} /></span>
            <span><FontAwesomeIcon icon={faTwitter} /></span>
            <span><FontAwesomeIcon icon={faFacebook} /></span>
            <span><FontAwesomeIcon icon={faYoutube} /></span>
          </div>
        </div>

        {/* Company */}
        <div className="footer-links">
          <h4>Company</h4>
          <p>About us</p>
          <p>Blog</p>
          <p>Contact us</p>
          <p>Pricing</p>
          <p>Testimonials</p>
        </div>

        {/* Support */}
        <div className="footer-links">
          <h4>Support</h4>
          <p>Help center</p>
          <p>Terms of service</p>
          <p>Legal</p>
          <p>Privacy policy</p>
          <p>Status</p>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>Stay up to date</h4>

          <div className="newsletter-input">
            <input type="email" placeholder="Your email address" />
            <button>➤</button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;