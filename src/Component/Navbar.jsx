import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-20 px-6 md:px-20 py-5 flex justify-between items-center text-white">
      <h1 className="text-2xl font-bold text-green-900">♻</h1>

      <nav className="hidden md:flex gap-8 font-medium">
        <Link to="/" className="hover:text-green-400 text-gray-300">Home</Link>
        <Link to="/about" className="hover:text-green-400 text-gray-300">About</Link>
        <Link to="/service" className="hover:text-green-400 text-gray-300">Services</Link>
        <Link to="/aware" className="hover:text-green-400 text-gray-300">Awareness</Link>
        <Link to="/booking" className="hover:text-green-400 text-gray-300">Booking</Link>
        <Link to="/contact" className="hover:text-green-400 text-gray-300">Contact</Link>
        <Link to="/payment" className="hover:text-green-400 text-gray-300">payment</Link>
      </nav>

      <Link to="/login">
        <button className="bg-green-900 hover:bg-green-400 px-5 py-2 rounded-full text-sm font-semibold">
          Log in
        </button>
      </Link>
    </header>
  );
};

export default Navbar;