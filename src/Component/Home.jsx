import React from "react";
import sideimg from "../images/women.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="w-full min-h-screen relative overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${sideimg})` }}
      ></div>

      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6 text-center">

        <div className="text-white max-w-3xl">

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Transform Waste into <br />
            Sustainability
          </h1>
          <p className="mt-6 text-gray-200 text-lg"> Join Harithakarmasena in building a cleaner, greener tomorrow. Professional waste management services for homes, businesses and communities. </p>

        </div>

      </section>

    </div>
  );
};

export default Home;
