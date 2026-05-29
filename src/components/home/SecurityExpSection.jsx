import React from "react";

const services = [
  {
    id: 1,
    title: "Our security system experts can help you as needed",
    description:
      "Security consultants can assess your current security situation and create a design that prevents threats and strengthens vulnerable points.",
    image:
      "	https://www.desindia.co.in/images/resource/feature-4.jpg",
    reverse: false,
  },
  {
    id: 2,
    title: "Combination of knowledge skills and experience",
    description:
      "As a maintenance worker, you use communication skills when providing clients and colleagues with clear instructions for fixing or maintaining.",
    image:
      "https://www.desindia.co.in/images/resource/feature-3.jpg",
    reverse: true,
  },
];

const SecurityExpertSection = ()=> {
  return (
    <div className="bg-[#f5f5f5] py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        {services.map((item) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 lg:grid-cols-2 items-center ${
              item.reverse ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            {/* Content */}
            <div className="bg-[#f8f8f8] shadow-sm px-8 md:px-12 py-12 z-10 relative lg:mx-0">
              <div className="w-7 h-[3px] bg-[#2347b4] mb-6"></div>

              <h2 className="text-3xl md:text-5xl font-bold text-[#222] leading-tight mb-6">
                {item.title}
              </h2>

              <p className="text-gray-600 leading-8 text-base mb-8 max-w-xl">
                {item.description}
              </p>

              <button className="text-[#ff5e14] font-semibold underline underline-offset-4 hover:text-[#e04e0f] transition">
                Request For Consultation
              </button>
            </div>

            {/* Image */}
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[420px] object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default SecurityExpertSection