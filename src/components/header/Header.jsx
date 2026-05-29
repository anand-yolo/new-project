import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaInstagram,
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left Section */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-blue-900" />
              <span>
                Call Us!: <strong>9411441729</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FaEnvelope className="text-blue-900" />
              <span>sales@newerasecurity.in</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              <FaFacebookF />,
              <FaTwitter />,
              <FaGooglePlusG />,
              <FaInstagram />,
            ].map((icon, index) => (
              <div
                key={index}
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-blue-900 hover:text-white transition duration-300 flex items-center justify-center cursor-pointer"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col lg:flex-row justify-between items-center gap-6">
          
          {/* Logo */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-widest text-blue-900 leading-none">
              DESIRED
            </h1>
            <p className="text-sm font-semibold text-blue-900 tracking-wide">
              ELECTRONIC SECURITY
            </p>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-wrap justify-center gap-8 text-gray-800 font-semibold">
            <li className="hover:text-blue-900 cursor-pointer transition">
              HOME
            </li>
            <li className="hover:text-blue-900 cursor-pointer transition">
              ABOUT US
            </li>
            <li className="hover:text-blue-900 cursor-pointer transition">
              PRODUCTS & SERVICES
            </li>
            <li className="hover:text-blue-900 cursor-pointer transition">
              CONTACT US
            </li>
          </ul>

          {/* Button */}
          <button className="bg-blue-900 hover:bg-blue-800 text-white px-7 py-4 rounded-md font-semibold transition duration-300">
            Enquire Now
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;