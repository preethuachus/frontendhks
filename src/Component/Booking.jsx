import React, { useState } from "react";

function Booking() {

  const [formData, setFormData] = useState({
    Fullname: "",
    Email: "",
    phonenumber: "",
    Service: "",
    Address: "",
    Date: "",
    Time: "",
    AdditionalNotes: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:8000/api/booking/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    console.log(data);

    alert("Booking Successful");
  };

  return (
    <div className="bg-gray-100 min-h-screen py-16 px-6 mt-15">

      <section className="max-w-4xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">
            Book Our Services
          </h1>
        </div>

        <div className="bg-green-50 shadow-lg rounded-2xl p-8">

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

            <input
              name="Fullname"
              placeholder="Full Name"
              className="border p-2"
              onChange={handleChange}
            />

            <input
              name="phonenumber"
              placeholder="Phone Number"
              className="border p-2"
              onChange={handleChange}
            />

            <input
              name="Email"
              placeholder="Email"
              className="border p-2"
              onChange={handleChange}
            />

            <select
              name="Service"
              className="border p-2"
              onChange={handleChange}
            >
              <option value="">Select Service</option>
              <option value="Waste Collection">Waste Collection</option>
              <option value="Recycling">Recycling</option>
            </select>

            <textarea
              name="Address"
              placeholder="Address"
              className="border p-2 md:col-span-2"
              onChange={handleChange}
            ></textarea>

            {/* Date */}
            <input
              type="date"
              name="Date"
              className="border p-2"
              onChange={handleChange}
            />

            {/* Time */}
            <input
              type="time"
              name="Time"
              className="border p-2"
              onChange={handleChange}
            />

            {/* Additional Notes */}
            <textarea
              name="AdditionalNotes"
              placeholder="Additional Notes"
              className="border p-2 md:col-span-2"
              onChange={handleChange}
            ></textarea>

            <button
              type="submit"
              className="bg-green-700 text-white p-3 rounded md:col-span-2"
            >
              Book Service
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Booking;