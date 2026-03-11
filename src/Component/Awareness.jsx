import React from "react";
import img from "../images/aww11.jpg";
import img1 from "../images/bin11.webp";
import img2 from "../images/leafs11.webp";
import img3 from "../images/Littering-5-320.webp";
import guide from "../assets/Awareness_Guide.pdf";

const Awareness = () => {
  return (
    <div className="bg-gradient from-green-50 to-white min-h-screen py-20 px-6 md:px-20 mt-15">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800">
          Environmental Awareness 🌍
        </h1>
        
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
          <img src={img1} alt="" className="w-full h-52 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Waste Segregation at Source 🚮
            </h2>
            <p className="text-gray-600 text-sm mb-3">
              Proper segregation helps in efficient recycling.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
          <img src={img} alt="" className="w-full h-52 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              The 3R Principle ♻️
            </h2>
            <p className="text-gray-600 text-sm">
              Reduce, Reuse and Recycle for a sustainable life.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
          <img src={img2} alt="" className="w-full h-52 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Home Composting 🌱
            </h2>
            <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition">
              Get Composting Kit
            </button>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
          <img src={img3} alt="" className="w-full h-52 object-cover" />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Say No to Single-Use Plastics 🚫
            </h2>
            <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition">
              Join Campaign
            </button>
          </div>
        </div>

      </div>

      {/* Download Section */}
      <div className="text-center mt-20 shadow-md p-8 bg-white hover:shadow-xl hover:bg-green-50 transition duration-300 rounded-2xl max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Download Our Awareness Guide
        </h2>

        <p className="text-gray-600 mb-4">
          Get our comprehensive guide on sustainable waste management practices.
        </p>

        <a
          href={guide}
          download
          className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition"
        >
          Download Free Guide ⬇️
        </a>
      </div>

    </div>
  );
};

export default Awareness;