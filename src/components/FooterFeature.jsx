import React from "react";
import "./FooterFeature.css";

const FooterFeature = () => {
  return (
    <section className="footer-feature">
      <div className="footer-feature-container">

        {/* Left Image */}
        <div className="footer-feature-image">
          <img src="images/footericon.png" alt="feature" />
        </div>

        {/* Right Content */}
        <div className="footer-feature-text">
          <h2>
            How to design your site footer like we did
          </h2>

          <p>
            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
            augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque
            elit erat a magna.
          </p>

          <button className="footer-feature-btn">Learn More</button>
        </div>

      </div>
    </section>
  );
};

export default FooterFeature;