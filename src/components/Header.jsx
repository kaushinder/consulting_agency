import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo + Text */}
        <div className="logo-section">
          <img
            src="images/newLogo.png"
            alt="logo"
            className="logo-img"
          />
          <h2 className="logo-text">ATS-Tech <br />
          services</h2>
        </div>

        {/* Nav */}
        <ul className="nav-list">
          <li>Home</li>
          <li>Features</li>
          <li>Community</li>
          <li>Blog</li>
          <li>Pricing</li>
        </ul>

        {/* Button */}
        <button className="register-btn">Register Now →</button>

      </div>
    </header>
  );
};

export default Header;