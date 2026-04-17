import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-text">
          <h1>
            Lessons and insights <br />
            <span>from 8 years</span>
          </h1>

          <p>
            Where to grow your business as a photographer: site or social media?
          </p>

          <button className="hero-btn">Register</button>
        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img
            src="images/illustration.png"
            alt="hero"
          />
        </div>

      </div>

      {/* Pagination Dots */}
      <div className="hero-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>

    </section>
  );
};

export default Hero;