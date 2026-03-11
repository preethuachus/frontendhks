import React from 'react'

const Footer = () => {
    return (
        <div className="bg-slate-900">
            {/* footer */}

            <footer className="bg-slate-900 text-gray-300 pt-12 pb-6 mt-5 w-full mr-9 ml-9 text-center">
                {/* Centered content container */}
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

                    {/* About Section */}
                    <div>
                        <h2 className="text-white text-lg font-semibold mb-4">
                            HarithaKarmaSena
                        </h2>
                        <p className="text-sm leading-6 mb-4">
                            Leading the way in sustainable waste management for a
                            cleaner, greener future.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="hover:text-green-400 cursor-pointer">About Us</li>
                            <li className="hover:text-green-400 cursor-pointer">Our Services</li>
                            <li className="hover:text-green-400 cursor-pointer">Awareness</li>
                            <li className="hover:text-green-400 cursor-pointer">Book Service</li>
                            <li className="hover:text-green-400 cursor-pointer">Contact Us</li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Services</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="hover:text-green-400 cursor-pointer">Recycling Services</li>
                            <li className="hover:text-green-400 cursor-pointer">Organic Waste</li>
                            <li className="hover:text-green-400 cursor-pointer">Commercial Waste</li>
                            <li className="hover:text-green-400 cursor-pointer">E-Waste Management</li>
                            <li className="hover:text-green-400 cursor-pointer">Biomedical Waste</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Newsletter</h3>
                        <p className="text-sm mb-4">
                            Subscribe to get updates on our services.
                        </p>

                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full px-3 py-2 rounded-l-md bg-slate-800 border border-slate-700 text-sm focus:outline-none"
                            />
                            <button className="bg-green-600 hover:bg-green-700 px-4 rounded-r-md transition">
                                →
                            </button>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-gray-400">
                    © 2024 HarithaKarmaSena. All rights reserved.
                </div>
            </footer>
        </div>
    )
}

export default Footer