import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // icons
import paintBrush from "../../assets/paint-brush.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 border-b border-gray-200 bg-white shadow-md px-4 sm:px-6 md:px-8">
      {/* Container */}
      <div className="flex flex-col md:grid md:grid-cols-3 md:items-center">
        
        {/* Left: Logo + Hamburger (on mobile) */}
        <div className="flex items-center justify-between py-1 md:py-0">
          {/* Logo */}
          <div className="flex items-center ">
            <img
              src={paintBrush}
              alt="Paint Brush Logo"
              className="w-20 h-20 sm:w-16 sm:h-16 lg:w-18 lg:h-18"
            />
            <h1
              className="sour-gummy text-xl sm:text-2xl font-extrabold"
              style={{ color: "#CA7842" }}
            >
              <span style={{ color: "#685752" }}>Srinu</span>HousePaintings
            </h1>
          </div>

          {/* Hamburger (mobile only) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Center: Navigation Links (desktop only) */}
        <ul className="hidden md:flex justify-center gap-4 md:gap-4 lg:gap-8 text-sm md:text-sm lg:text-base md:ml-8 font-medium text-gray-800">
          <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
          <li><Link to="/services" className="hover:text-blue-500">Services</Link></li>
          <li><Link to="/images" className="hover:text-blue-500">Images</Link></li>
          <li><Link to="/tools" className="hover:text-blue-500">Tools</Link></li>
          <li><Link to="/about" className="hover:text-blue-500">About</Link></li>
        </ul>

        {/* Right: Call Button */}
        <div className="flex justify-center md:justify-end mb-2 md:mb-0">
          <a
            href="tel:9848556921"
            className="px-4 py-2 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 text-sm sm:text-base"
          >
            Call: 9848556921
          </a>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md border-t border-gray-200">
          <ul className="flex flex-col items-center gap-4 py-4 text-md font-medium text-gray-800">
            <li><Link to="/" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/services" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Services</Link></li>
            <li><Link to="/images" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Images</Link></li>
            <li><Link to="/tools" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>Tools</Link></li>
            <li><Link to="/about" className="hover:text-blue-500" onClick={() => setIsOpen(false)}>About</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
