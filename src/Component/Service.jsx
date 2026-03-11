import React from "react";
import { Recycle, Leaf, Building2, Laptop, ShieldPlus, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Service = () => {
  return (
    <div className="w-full mt-15">

      {/* Purple Top Section */}
      <div className="bg-gradient from-purple-600 to-indigo-600 h-64 flex items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
          OUR SERVICES
        </h1>
      </div>

      {/* Cards Section */}
      <div className=" pb-20 -mt-50 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <Recycle className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">Recycling Services</h3>
            <p className="text-gray-600 mb-4">
              Collection and recycling of plastic, paper, metal, and glass waste from households.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <Leaf className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">Organic Waste</h3>
            <p className="text-gray-600 mb-4">
              Sustainable composting solutions for biodegradable and kitchen waste.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <Building2 className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">Commercial Waste</h3>
            <p className="text-gray-600 mb-4">
              Waste collection services for offices, shops, and industrial units.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <Laptop className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">E-Waste Management</h3>
            <p className="text-gray-600 mb-4">
              Safe disposal of electronic items like computers, phones, and appliances.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <ShieldPlus className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">Biomedical Waste</h3>
            <p className="text-gray-600 mb-4">
              Proper handling and disposal of medical and hazardous waste materials.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

          {/* Card 6 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
            <div className="bg-green-900 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
              <BookOpen className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3">Awareness Programs</h3>
            <p className="text-gray-600 mb-4">
              Community education programs on waste segregation and sustainability.
            </p>
            <Link to="/collection" className="text-purple-600 font-semibold text-sm">
              MORE
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Service;