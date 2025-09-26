import React from "react";
import { Paintbrush, Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Paintbrush size={28} className="text-yellow-400" />
            <h1 className="text-xl font-bold text-white">SrinuHousePainting</h1>
          </div>
          <p className="text-sm">
            Professional painting services for homes and businesses.  
            We bring colors to life with quality, care, and perfection.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-yellow-400">Services</a></li>
            <li><a href="#about" className="hover:text-yellow-400">About Us</a></li>
            <li><a href="#gallery" className="hover:text-yellow-400">Gallery</a></li>
            <li><a href="#contact" className="hover:text-yellow-400">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Contact</h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Phone size={18} /> +91 9848556921
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> samsamuel3527@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={18} /> Hyderabad, India
            </li>
          </ul>

          {/* Social Media */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-yellow-400"><Facebook size={22} /></a>
            <a href="#" className="hover:text-yellow-400"><Instagram size={22} /></a>
            <a href="#" className="hover:text-yellow-400"><Twitter size={22} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} House Paintings. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
