import React from "react";
import {
  ShieldCheck,
  Fingerprint,
  MonitorSmartphone,
  Check,
  PhoneCall,
} from "lucide-react";

const features = [
  {
    title: "Best Surveillance",
    desc: "Choosing the best surveillance solution depends on your specific needs.",
    icon: <Fingerprint size={34} />,
    active: false,
  },
  {
    title: "24/7 Protection",
    desc: "This wireless battery-powered security camera boasts 4K continuous recording.",
    icon: <ShieldCheck size={34} />,
    active: true,
  },
  {
    title: "Expert Solutions",
    desc: "Company offer a wide range of products and services tailored to various needs.",
    icon: <MonitorSmartphone size={34} />,
    active: false,
  },
];

const offers = [
  "High-quality CCTV cameras for real-time monitoring and crime prevention",
  "Comprehensive safety equipment for homes, offices, and industrial sites",
  "Certified fire extinguishers to safeguard against fire hazards",
  "Expert consultation and installation services to maximize security",
];

const SecuritySection = () => {
  return (
    <div className="bg-[#f4f4f4] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white shadow-md rounded-md p-6 md:p-8">
          {features.map((item, index) => (
            <div
              key={index}
              className={`border rounded-sm p-8 transition-all duration-300 ${
                item.active
                  ? "bg-[#154785] text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <div
                className={`mb-5 ${
                  item.active ? "text-sky-300" : "text-sky-400"
                }`}
              >
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p
                className={`leading-8 text-sm ${
                  item.active ? "text-gray-100" : "text-gray-600"
                }`}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch mt-20 shadow-md overflow-hidden bg-white rounded-sm">
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://www.desindia.co.in/images/resource/about-1.jpg"
              alt="Security Camera"
              className="w-full h-full min-h-[500px] object-cover"
            />

            {/* Overlay Box */}
            <div className="absolute bottom-8 right-0 bg-sky-400 text-white px-6 md:px-8 py-5 shadow-lg max-w-sm">
              <h3 className="text-2xl md:text-3xl leading-relaxed font-light">
                Putting Solutions To Work
                <br />
                For You In Better Ways
              </h3>
            </div>
          </div>

          {/* Right Content */}
          <div className="px-6 md:px-12 py-10 flex flex-col justify-center">
            {/* About Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-sky-400"></div>
              <span className="text-gray-600">About Us</span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
              We Protect Home & Business
              <br />
              View Anytime, Anywhere
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-8 mb-10">
              At [DESIRED ELECTRONIC SECURITY], safety isn’t just a
              service—it’s our promise. We specialize in providing
              cutting-edge CCTV camera systems and a full range of
              safety and security solutions designed to protect what
              matters most.
            </p>

            {/* Offer List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {offers.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <Check
                    className="text-[#154785] mt-1 shrink-0"
                    size={18}
                  />

                  <p className="text-gray-700 leading-7 text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Contact Box */}
            <div className="bg-[#efefef] rounded-md px-6 py-6 flex items-center gap-5 shadow-sm w-full max-w-md">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#154785] shadow">
                <PhoneCall size={28} />
              </div>

              <div>
                <p className="text-xl text-gray-800 mb-1">
                  Call For A FREE Quote
                </p>

                <h3 className="text-3xl md:text-4xl font-bold text-[#154785] tracking-wide">
                  9411441729
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;