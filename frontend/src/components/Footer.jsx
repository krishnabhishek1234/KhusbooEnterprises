import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="w-full  mt-32">
      {/* Inner Content Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-6">
        
        {/* Footer Grid */}
        <div className="flex flex-col md:grid md:grid-cols-[3fr_1fr_1fr] gap-10 md:gap-14 my-10 text-sm">
          
          {/* Left Section */}
          <div>
            <img className="mb-5 w-36 sm:w-44" src={assets.logo} alt="Company logo" />
            <p className="text-gray-600 leading-6 md:w-3/4">
              KhusbooEnterprises is a modern web-based doctor appointment management
              system that makes healthcare scheduling simple and efficient. Patients can
              easily book, reschedule, or cancel appointments with their preferred doctors,
              while doctors can manage their availability and appointments through a
              dedicated dashboard.
            </p>
          </div>

          {/* Center Section */}
          <div className="text-center md:text-left">
            <p className="text-lg sm:text-xl font-medium mb-4">COMPANY</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li className="hover:text-orange-500 cursor-pointer">Home</li>
              <li className="hover:text-orange-500 cursor-pointer">About us</li>
              <li className="hover:text-orange-500 cursor-pointer">Contact</li>
              <li className="hover:text-orange-500 cursor-pointer">Privacy policy</li>
            </ul>
          </div>

          {/* Right Section */}
          <div className="text-center md:text-left">
            <p className="text-lg sm:text-xl font-medium mb-4">GET IN TOUCH</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li>9876543210</li>
              <li>khusbooenterprises@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Divider + Copyright */}
        <hr className="border-gray-300" />
        <p className="py-5 text-sm text-center text-gray-500">
          © 2025 KhusbooEnterprises — All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
