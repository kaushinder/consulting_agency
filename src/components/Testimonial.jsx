import React from "react";
import "./Testimonial.css";

const Testimonial = () => {
  return (
    <section className="testimonial">
      <div className="testimonial-container">

        {/* Left Image */}
        <div className="testimonial-image">
          <img src="images/footericon.png" alt="client" />
        </div>

        {/* Right Content */}
        <div className="testimonial-content">

          <p className="testimonial-text">
            "ATS-Tech has transformed the way we manage our projects. The intuitive interface and powerful features have significantly improved our team's productivity and collaboration. We highly recommend ATS-Tech to any organization looking for an efficient project management solution."
          </p>

          <h4 className="testimonial-name">Kaushinder singh raghav</h4>
          <p className="testimonial-role">
            Fullstack Developer, ATS-Tech
          </p>

          {/* Logos */}
          <div className="testimonial-logos">
            <img src="images/client0.png" alt="logo" />
            <img src="images/client1.png" alt="logo" />
            <img src="images/client2.png" alt="logo" />
            <img src="images/client3.png" alt="logo" />
            <img src="images/client4.png" alt="logo" />
            <img src="images/client5.png" alt="logo" />
          </div>

          {/* CTA */}
          <div className="testimonial-cta">
            <span>Meet all customers →</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonial;