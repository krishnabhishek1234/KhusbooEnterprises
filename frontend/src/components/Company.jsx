import React from "react";
import { assets } from "../assets/assets";

const Company = () => {
    return (
        <div className="my-10">
            {/* Section Title */}
            <div className="text-center mb-6">
                <p className="text-xl md:text-3xl font-semibold">
                    Choose products from brands
                </p>
            </div>

            {/* Scrollable Brand Row */}
            <div className="flex gap-6 px-4 py-3 overflow-x-auto scroll-smooth justify-start lg:justify-center">
                {[
                    { img: assets.marico, name: "Marico" },
                    { img: assets.ajay, name: "Ajay" },
                    { img: assets.thai, name: "Thai" },
                    { img: assets.zedblack, name: "Zed Black" },
                    { img: assets.zedblack, name: "Zed Black" },
                ].map((brand, index) => (
                    <div
                        key={index}
                        className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center shrink-0
                                   overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-md"
                    >
                        <img
                            className="w-full h-full object-contain p-2"
                            src={brand.img}
                            alt={brand.name}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Company;
