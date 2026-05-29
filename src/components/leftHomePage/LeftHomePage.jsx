import React from "react";

const LeftHomePage = () => {
  return (
    <div className="relative min-h-screen bg-[#031307] overflow-hidden text-white px-10 py-12 flex flex-col justify-between">

      {/* Background Circles */}
      <div className="absolute top-0 right-[-150px] w-[500px] h-[500px] border border-green-900 rounded-full opacity-30"></div>

      <div className="absolute bottom-[-200px] left-[-150px] w-[400px] h-[400px] border border-green-900 rounded-full opacity-20"></div>

      {/* Top Section */}
      <div>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-[#22C55E] w-12 h-12 rounded-xl flex items-center justify-center text-black text-2xl font-bold">
            🚌
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              Yolo<span className="text-green-500">Bus</span>
            </h1>
            <p className="text-[#4B6B52] text-sm uppercase">
              Internal Portal
            </p>
          </div>
        </div>

        {/* Tag */}
        <div className="mt-14">
          <span className="text-[#4B6B52] px-2 py-1 text-sm font-semibold uppercase">
            Command Center
          </span>
        </div>

        {/* Main Heading */}
        <div className="mt-6 leading-tight">
          <h1 className="text-7xl font-bold">Control.</h1>

          <h1 className="text-7xl font-bold mt-4">
            Track.
          </h1>

          <h1 className="text-7xl font-bold text-[#22C55E] mt-4">
            Deliver.
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-[#4B6B52] text-2xl mt-12">
          One platform. Four roles. Total visibility.
        </p>

        {/* Access Levels */}
        <div className="mt-16">
          <h3 className="text-[#4B6B52] uppercase font-semibold text-sm">
            Access Levels
          </h3>

          <div className="grid grid-cols-2 gap-4 mt-6">

            <div className="bg-[#112915] border border-[#1E3A24] rounded-full px-5 py-3 flex items-center gap-3">
              <div className="w-3 h-3 bg-[#22C55E] rounded-full"></div>
              <span className="text-xl">Operations</span>
            </div>

            <div className="bg-[#112915] border border-[#1E3A5F] rounded-full px-5 py-3 flex items-center gap-3">
              <div className="w-3 h-3 bg-[#3B82F6] rounded-full"></div>
              <span className="text-xl">Ground Ops</span>
            </div>

            <div className="bg-[#112915] border border-[#3A2E14] rounded-full px-5 py-3 flex items-center gap-3">
              <div className="w-3 h-3 bg-[#F59E0B] rounded-full"></div>
              <span className="text-xl">Revenue</span>
            </div>

            <div className="bg-[#112915] border border-[#334155] rounded-full px-5 py-3 flex items-center gap-3">
              <div className="w-3 h-3 bg-[#94A3B8] rounded-full"></div>
              <span className="text-xl">Admin</span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Stats */}
      <div className="flex gap-10 mt-10">

        <div>
          <h1 className="text-6xl font-bold">500+</h1>
          <p className="text-[#4B6B52] uppercase mt-2">
            Trips/Day
          </p>
        </div>

        <div>
          <h1 className="text-6xl font-bold">80+</h1>
          <p className="text-[#4B6B52] uppercase mt-2">
            Buses
          </p>
        </div>

        <div>
          <h1 className="text-6xl font-bold text-[#22C55E]">4</h1>
          <p className="text-[#4B6B52] uppercase mt-2">
            Roles/Daily
          </p>
        </div>

      </div>
    </div>
  );
};

export default LeftHomePage;
