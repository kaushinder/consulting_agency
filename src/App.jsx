import React from "react";
import "./index.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Community from "./components/Community";
import Feature from "./components/Feature";
import Stats from "./components/Stats";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Clients />
      <Community />
      <Feature />
      <Stats />
      <Testimonial />
      <Footer />
    </>
  );
}

export default App;