import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

export default function Login() {

  const navigate = useNavigate();

  // ✅ formData state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: formData.name,
          password: formData.password
        })
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        alert("Login Successful ✅");
        navigate("/home");
      } else {
        alert(data.message || "Invalid login");
      }

    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-green-50">

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full border p-2 rounded-md"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border p-2 rounded-md"
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border p-2 rounded-md"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-gray-600">
            <input type="checkbox" />
            Remember me
          </label>
          <span className="text-green-700 hover:underline cursor-pointer">
            Forgot Password?
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white py-2.5 rounded-full transition duration-300 font-medium"
        >
          Login to Account
        </button>

        <div className="text-center text-sm text-gray-600">
          Or login with
        </div>

        <div className="flex justify-center gap-4">
          <button className="bg-white border px-4 py-2 rounded-md shadow-sm hover:bg-gray-50">
            <FcGoogle />
          </button>
          <button className="bg-white border px-4 py-2 rounded-md shadow-sm hover:bg-gray-50">
            <FaFacebook />
          </button>
        </div>

        <p className="text-center small text-gray-600 mt-4">
          Don't have an account?{" "}
          <br />
          <Link to={"/create"}>
            <span className="text-green-700 font-medium hover:underline cursor-pointer">
              Register now
            </span>
          </Link>
        </p>

      </form>
    </div>
  );
}