// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar.jsx";
import Footer from "../src/components/footer/Footer.jsx"
import Home from "../src/pages/Home.jsx"
import Services from "../src/pages/Services.jsx"
import Images from "../src/pages/Images.jsx"
import Tools from "../src/pages/Tools.jsx"
import About from "../src/pages/About.jsx"


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/about" element={<About />} />
        <Route path="/images" element={<Images />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
