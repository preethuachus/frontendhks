import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function CreateAccount() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    accountType: "Residential User",
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.agreeTerms) {
      alert("Please agree to Terms");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const role =
      formData.accountType === "Residential User"
        ? "residential"
        : "commercial";

    const username = formData.fullName.replace(/\s+/g, "");

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/api/createaccount/createaccount/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            email: formData.email,
            phone: formData.phoneNumber,
            password: formData.password,
            role: role,
          }),
        }
      );

      const data = await response.json();
      console.log(data);

      if (response.ok) {

        alert("Account created successfully ✅");

        // ✅ LOGIN PAGE REDIRECT
        navigate("/login");

      } else {

        alert("Error: " + JSON.stringify(data));

      }

    } catch (error) {

      console.log(error);
      alert("Server Error");

    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 mt-15">

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Join HarithaKarmaSena and start your journey towards sustainability
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="tel"
            name="phoneNumber"
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="password"
            name="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />

          <select
            name="accountType"
            value={formData.accountType}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option>Residential User</option>
            <option>Commercial User</option>
          </select>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
            />
            <label className="ml-2 text-sm">
              I agree to Terms & Conditions
            </label>
          </div>

          <button className="w-full bg-green-600 text-white py-2 rounded">
            Create Account
          </button>
        

        </form>

      </div>

    </div>
  );
}