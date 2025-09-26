import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import scroll1 from "../../assets/scroll1.jpg"
import scroll2 from "../../assets/scroll2.jpg"
import scroll3 from "../../assets/scroll3.webp"
import scroll4 from "../../assets/scroll4.webp"
import scroll5 from "../../assets/scroll5.webp"
import scroll6 from "../../assets/scroll6.webp"
import scroll7 from "../../assets/scroll7.webp"
import scroll8 from "../../assets/scroll8.webp"
import scroll9 from "../../assets/scroll9.webp"
import scroll10 from "../../assets/scroll10.webp"



const photos = [
    scroll5,
    scroll6,
    scroll7,
    scroll8,
    scroll9,
    scroll10,
    scroll1,
    scroll2,
    scroll3,
    scroll4,
    
  
];

const PhotoSlide = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 3s
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % photos.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="relative w-full max-w-l mx-auto overflow-hidden rounded-2xl shadow-lg mt-4">
      <motion.img
        key={photos[current]}
        src={photos[current]}
        alt="slideshow"
        className="w-full h-80 object-cover"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Prev Button */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default PhotoSlide;
