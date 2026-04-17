import React from "react";
import "./Feature.css";

const Feature = () => {
  return (
    <section className="feature">
      <div className="feature-container">

        {/* Left Image */}
        <div className="feature-image">
          <img src="images/frame.png" alt="feature" />
        </div>

        {/* Right Content */}
        <div className="feature-text">
          <h2>
            A powerful, all-in-one <br />
            community management software
          </h2>

          <p>
            We are a team of passionate individuals who are dedicated to helping
            organizations of all sizes manage their communities more effectively.
          </p>

          <button className="feature-btn">Learn More</button>
        </div>

      </div>
    </section>
  );
};

export default Feature;