import React from "react";
import "./Community.css";

const Community = () => {
  return (
    <section className="community">
      <div className="community-container">

        <h2>
          Manage your entire community <br />
          in a single system
        </h2>
        <p>Who is Nexcent suitable for?</p>

        <div className="community-cards">

          <div className="card">
            <div className="icon">
              <img src="images/organization.png" alt="" />
            </div>
            <h4>Membership Organisations</h4>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          <div className="card">
            <div className="icon">
              <img src="images/events.png" alt="" />
            </div>
            <h4>National Associations</h4>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

          <div className="card">
            <div className="icon">
              <img src="images/club.png" alt="group" />
            </div>
            <h4>Clubs And Groups</h4>
            <p>
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Community;