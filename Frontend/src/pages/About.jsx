import React, { useState } from "react";
import profilePic from "../assets/profile.jpg";

const About = () => {
  const [mousePos, setMousePos] = useState(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setMousePos(null); // remove glow
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 ">
      <div
        className="relative w-full max-w-3xl px-4 sm:px-6 md:px-8 py-8 rounded-2xl shadow-2xl bg-gray-300 mt-[100px] sm:mt-[120px] md:mt-[150px] mb-[40px] md:mb-[50px] overflow-hidden shadow-gray-500/60"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Hover Glow Effect */}
        {mousePos && (
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-300"
            style={{
              background: `radial-gradient(circle 200px at ${mousePos.x}px ${mousePos.y}px, white, transparent 80%)`,
            }}
          />
        )}

        {/* Profile Image */}
        <div className="flex justify-center mb-6 relative z-10">
          <img
            src={profilePic}
            alt="Painter"
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full border-4 border-gray-500 shadow-lg object-cover"
          />
        </div>

        {/* Painter Info */}
        <div className="text-left space-y-4 relative z-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
            Srinu Banoth Painter
          </h1>

          <p className="text-black text-sm sm:text-base">
            <span className="text-base sm:text-lg font-semibold">Location:</span>{" "}
            Miyapur, Hyderabad
          </p>

          <p className="text-black text-sm sm:text-base break-words">
            <span className="text-base sm:text-lg font-semibold">Phone/WhatsApp:</span>{" "}
            +91 9848556921 <br className="sm:hidden" /> alternate: 8096480155
          </p>

          <p className="text-black text-sm sm:text-base break-words">
            <span className="text-base sm:text-lg font-semibold">Email:</span>{" "}
            samsamuel3527@gmail.com
          </p>

          <p className="text-black text-sm sm:text-base leading-relaxed">
            <span className="text-base sm:text-lg font-semibold">Experience:</span>{" "}
            I have over 25+ years of experience in the painting field. During this
            time, I have completed hundreds of projects. I assure you of high-quality
            work and neatness in every project.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
