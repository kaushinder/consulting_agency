import React from "react";
import "./Stats.css";

const Stats = () => {
  return (
    <section className="stats">
      <div className="stats-container">

        {/* Left Content */}
        <div className="stats-text">
          <h2>
            Helping a local <br />
            <span>business reinvent itself</span>
          </h2>
          <p>We reached here with our hard work and dedication</p>
        </div>

        {/* Right Stats */}
        <div className="stats-box">

          <div className="stat-item">
            <img src="/images/organization.png" alt="" className="icon-img" />
            <div>
              <h3>2,245,341</h3>
              <p>Members</p>
            </div>
          </div>

          <div className="stat-item">
            <img src="/images/club.png" alt="" className="icon-img" />
            <div>
              <h3>46,328</h3>
              <p>Clubs</p>
            </div>
          </div>

          <div className="stat-item">
            <img src="/images/events.png" alt="" className="icon-img" />
            <div>
              <h3>828,867</h3>
              <p>Event Bookings</p>
            </div>
          </div>

          <div className="stat-item">
            <img src="/images/payment.png" alt="" className="icon-img" />
            <div>
              <h3>1,926,436</h3>
              <p>Payments</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Stats;