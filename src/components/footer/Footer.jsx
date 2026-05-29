import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaInstagram,
  FaHome,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  const workImages = [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  ];

  return (
    <footer className="bg-[#02131d] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* About Us */}
        <div>
          <div className="w-6 h-1 bg-orange-500 mb-4"></div>

          <h2 className="text-3xl font-semibold mb-6">About Us</h2>

          <p className="text-gray-400 leading-8 text-lg">
            At [DESIRED ELECTRONIC SECURITY], safety isn&apos;t just a
            service—it&apos;s our promise. We specialize in providing
            cutting-edge CCTV camera systems and a full range of safety and
            security solutions.
          </p>

          {/* Social Icons */}
          <div className="flex gap-1 mt-8">
            {[
              <FaFacebookF />,
              <FaTwitter />,
              <FaGooglePlusG />,
              <FaInstagram />,
            ].map((icon, index) => (
              <div
                key={index}
                className="w-14 h-14 bg-blue-800 hover:bg-orange-500 transition duration-300 flex items-center justify-center cursor-pointer"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <div className="w-6 h-1 bg-orange-500 mb-4"></div>

          <h2 className="text-3xl font-semibold mb-6">Quick Link</h2>

          <ul className="space-y-5 text-gray-400 text-lg">
            <li className="hover:text-orange-400 cursor-pointer transition">
              CCTV Cameras
            </li>

            <li className="hover:text-orange-400 cursor-pointer transition">
              Fire Extinguisher
            </li>

            <li className="hover:text-orange-400 cursor-pointer transition">
              Security System
            </li>

            <li className="hover:text-orange-400 cursor-pointer transition">
              Dome Camera
            </li>

            <li className="hover:text-orange-400 cursor-pointer transition">
              Smoke Detector
            </li>
          </ul>
        </div>

        {/* Our Works */}
        <div>
          <div className="w-6 h-1 bg-orange-500 mb-4"></div>

          <h2 className="text-3xl font-semibold mb-6">Our Works</h2>

          <div className="grid grid-cols-3 gap-2">
            {workImages.map((img, index) => (
              <img
                key={index}
                src={`${img}?w=300`}
                alt="work"
                className="w-full h-24 object-cover rounded-sm hover:scale-105 transition duration-300"
              />
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <div className="w-6 h-1 bg-orange-500 mb-4"></div>

          <h2 className="text-3xl font-semibold mb-6">Contact Info.</h2>

          <div className="space-y-6 text-gray-400 text-lg">
            <div className="flex items-start gap-4">
              <FaHome className="mt-1 text-gray-500" />
              <p>
                H No-74 Ground Floor, Gali No-4 Near Parsad Office, Kadipur
                Gurugram -122001
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-gray-500" />
              <p>+91-9411441729</p>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-gray-500" />
              <p>sales@newerasecurity.in</p>
            </div>

            <div className="flex items-center gap-4">
              <FaGlobe className="text-gray-500" />
              <p>https://www.newerasecurity.in</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;