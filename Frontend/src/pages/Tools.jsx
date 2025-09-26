import React from "react";
import {toolsArray} from "../assets/assets.js"


const Tools = () => {
  return (
    <div className="min-h-screen bg-gray-200/95 pb-10 pt-30 px-6 ">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12 pt-10 md:pt-0">
        Painting Tools
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {toolsArray.map((mytool, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-3 flex flex-col items-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src={mytool.image}
              alt={mytool.title}
              className="max-w-full max-h-52 object-contain mb-4"
            />
            <h2 className="text-lg font-semibold text-gray-800 text-center">
              {mytool.title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tools;
