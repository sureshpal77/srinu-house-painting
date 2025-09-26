import React from "react";
import { services } from "../assets/assets.js";

const Services = () => {
  return (
    <div className="min-h-screen bg-gray-200/50 pb-12 pt-27 px-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12 pt-10 md:pt-0">
        Our Painting Services
      </h1>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-red-100/95 via-white to-green-100/85 shadow-lg rounded-xl p-4 hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            {/* Image */}
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-40 object-cover shadow-lg rounded-md mb-4 "
            />

            {/* Title */}
            <h2 className="text-xl font-semibold text-blue-800 mb-3">
              {service.title}
            </h2>

            {/* Description */}
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
