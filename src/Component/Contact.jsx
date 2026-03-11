import React, { useState } from 'react'
import Footer from '../Component/Footer'

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phnumber: "",
        subject: "",
        message: ""
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch("http://127.0.0.1:8000/api/contact/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()
            console.log(data)

            if (response.ok) {
                alert("Message sent successfully!")

                setFormData({
                    name: "",
                    email: "",
                    phnumber: "",
                    subject: "",
                    message: ""
                })
            } else {
                alert("Error sending message")
            }

        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="bg-gray-100 min-h-screen py-12 px-4 mt-15">

            <section className="max-w-5xl mx-auto">

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold">Contact Us</h1>
                    <p className="text-gray-600 mt-2 mr-20">
                        We’re here to help. Reach out to us anytime
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">

                    <div className="bg-white p-6 rounded-xl shadow hover:bg-green-50 transition">
                        <h2 className="font-semibold text-lg ml-19">Call Us 📞</h2>
                        <p className="mt-2 text-gray-700">+91 1800 123 4567</p>
                        <span className="text-sm text-gray-500 ml-12">
                            Mon–Sat: 8AM – 8PM
                        </span>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:bg-green-50 transition">
                        <h2 className="font-semibold text-lg ml-25">Email Us ✉️</h2>
                        <p className="mt-2 text-gray-700">
                            support@harithakarmasena.com
                        </p>
                        <span className="text-sm text-gray-500 ml-17">
                            24/7 Email Support
                        </span>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow hover:bg-green-50 transition">
                        <h2 className="font-semibold text-lg ml-25">Visit Us 📍</h2>
                        <p className="mt-2 text-gray-700">
                            123 Green Street, Eco City
                        </p>
                        <span className="text-sm text-gray-500 ml-14">
                            Main Office Location
                        </span>
                    </div>

                </div>

                {/* Contact Form */}

                <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl mx-auto">

                    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">

                        <h2 className="md:col-span-2 text-lg font-semibold mb-2">
                            Send Us a Message
                        </h2>

                        <div className="flex flex-col">
                            <label className="text-sm mb-1">Your Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-1 focus:ring-green-600 outline-none"
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className="text-sm mb-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-1 focus:ring-green-600 outline-none"
                            />
                        </div>

                        <div className="flex flex-col md:col-span-2">
                            <label className="text-sm mb-1">Phone Number</label>
                            <input
                                type="text"
                                name="phnumber"
                                value={formData.phnumber}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                 className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-1 focus:ring-green-600 outline-none"
                                
                            />
                        </div>

                        <div className="flex flex-col md:col-span-2">
                            <label className="text-sm mb-1">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What is this about?"
                                className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:ring-1 focus:ring-green-600 outline-none"
                            />
                        </div>

                        <div className="flex flex-col md:col-span-2">
                            <label className="text-sm mb-1">Message</label>
                            <textarea
                                rows="3"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message/feedback here..."
                                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-green-600 outline-none resize-none"
                            ></textarea>
                        </div>

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full bg-green-700 text-white py-2 rounded-full text-sm font-medium hover:bg-green-800 transition"
                            >
                                Send Message
                            </button>
                        </div>

                    </form>

                </div>

            </section>

            <Footer />

        </div>
    )
}

export default Contact