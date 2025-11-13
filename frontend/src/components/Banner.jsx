import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto mt-20 px-4 sm:px-6">
      {/* Orange Banner */}
      <div className="flex flex-col md:flex-row bg-blue-400 rounded-lg shadow-lg px-6 sm:px-10 md:px-12 py-10 md:py-16 overflow-hidden">

        {/* Left Text Section */}
        <div className="flex-1 flex flex-col justify-center text-center md:text-left">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white leading-snug">
            <p>Buy Products</p>
            <p className="mt-3 md:mt-4">From Trusted Dealer</p>
          </div>

          <button
            onClick={() => {
              navigate("/login");
              scrollTo(0, 0);
            }}
            className="bg-white text-sm sm:text-base text-gray-700 px-6 sm:px-8 py-2 sm:py-3 rounded-full mt-6 hover:scale-105 transition-transform duration-300 font-medium self-center md:self-start"
          >
            Create account
          </button>
        </div>

        {/* Right Image Section */}
        <div className="hidden md:flex md:w-1/2 lg:w-[340px] relative ">
          <img
            src={assets.banner}
            alt="Banner"
            className="w-full object-contain absolute "
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
