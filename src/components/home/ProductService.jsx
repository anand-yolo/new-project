import React from "react";

const services = [
  {
    title: "CCTV Camera",
    description:
      "CCTV, or closed-circuit television, also known as video surveillance is a system that uses cameras to capture.",
    image:
      "https://www.desindia.co.in/images/resource/service-10.jpg",
  },
  {
    title: "Fire Extinguisher",
    description:
      "Fire extinguishers are essential safety devices designed to put out or control small fires.",
    image:
     "https://www.desindia.co.in/images/resource/service-32.jpg",
  },
  {
    title: "Fire Alarm System",
    description:
      "Fire alarm systems are essential safety devices designed to detect fires or related emergencies.",
    image:
      "https://www.desindia.co.in/images/resource/service-33.jpg",
  },
  {
    title: "Security System",
    description:
      "Security systems are networks of interconnected electronic devices designed to protect homes, businesses.",
    image:
     "https://www.desindia.co.in/images/resource/service-34.jpg",
  },
  {
    title: "Dome Camera",
    description:
      "Dome cameras are a type of CCTV security camera characterized by their dome-shaped.",
    image:
     "https://www.desindia.co.in/images/resource/service-35.jpg",
  },
  {
    title: "Smoke Detector",
    description:
      "Smoke detectors are crucial safety devices designed to sense smoke, typically as an indicator of fire.",
    image:
      "https://www.desindia.co.in/images/resource/service-36.jpg",
  },
  {
    title: "EPABX System",
    description:
      "An EPABX (Electronic Private Automatic Branch Exchange) system is a private telephone network.",
    image:
      "https://www.desindia.co.in/images/resource/service-37.jpg",
  },
  {
    title: "Fire Suppression System",
    description:
      "Fire suppression systems are essential for safeguarding people and property from devastating fire effects.",
    image:
     "https://www.desindia.co.in/images/resource/service-38.jpg",
  },
];

const ProductsServices = () => {
  return (
    <section className="relative bg-[#0d3d7d] py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:120px_120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="w-10 h-1 bg-cyan-400 mx-auto mb-5"></div>

          <h2 className="text-5xl font-bold text-white mb-5">
            Products & Services
          </h2>

          <p className="text-gray-200 max-w-2xl mx-auto leading-8">
            Bring the table win-win survival strategies to ensure proactive
            domination end the day light going forward new normal that evolved
            from generation heading towards.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-md overflow-hidden shadow-lg flex flex-col sm:flex-row hover:scale-[1.02] transition duration-300"
            >
              {/* Image */}
              <div className="sm:w-[38%] h-64 sm:h-auto overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="sm:w-[62%] p-7">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-7 mb-6">
                  {service.description}
                </p>

                <button className="text-sky-500 font-semibold hover:text-sky-700 transition">
                  More Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsServices;