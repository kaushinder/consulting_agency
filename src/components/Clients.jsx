import React from "react";
import "./Clients.css";

const Clients = () => {
  return (
    <section className="clients">
      <div className="clients-container">

        {/* Heading */}
        <h2>Our Clients</h2>
        <p>We have been working with some Fortune 500+ clients</p>

        {/* Logos */}
        <div className="clients-logos">
          <img src="images/client0.png" alt="client" />
          <img src="images/client1.png" alt="client" />
          <img src="images/client2.png" alt="client" />
          <img src="images/client3.png" alt="client" />
          <img src="images/client4.png" alt="client" />
          <img src="images/client5.png" alt="client" />
          <img src="images/client7.png" alt="client" />
        </div>

      </div>
    </section>
  );
};

export default Clients;