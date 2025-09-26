import React, { useState } from "react";
import { paintingImages } from '../assets/assets.js';

const Images = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen bg-gray-300/50 pb-20 pt-24 px-6 ">
      <h1 className="text-4xl font-bold text-center pt-10 md:pt-0 text-gray-800 mb-12 mt-5 ">
        Our Painting Images
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paintingImages.map((img, index) => (
          <div
            key={index}
            className="w-full h-64 overflow-hidden rounded-lg shadow-md cursor-pointer"
            onClick={() => setSelectedImage(img)}
          >
            <img
              src={img}
              alt={`Painting ${index + 1}`}
              className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)} // Close on background click
        >
          <img
            src={selectedImage}
            alt="Full Painting"
            className="max-h-[90%] max-w-[90%] rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default Images;
