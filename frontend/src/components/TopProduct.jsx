import React from "react"
import { assets } from "../assets/assets"

const TopProduct = () => {
    return (
        <div className="mt-4 flex flex-col  justify-center items-center overflow-hidden">
            <div>
                <p className="text-2xl font-semibold text-center p-8">Top Products</p>
            </div>
            <div className=" grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5  gap-x-4 gap-y-6">
                <div className="border border-gray-200 shadow-md w-53   rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100  " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>
                <div className="border border-gray-200 shadow-md w-53  rounded-xl overflow-hidden bg-white 
                transition-transform transition-shadow duration-500 ease-out 
                hover:-translate-y-2 hover:scale-100 hover:shadow-2xl">
                    <img className="bg-blue-100 " src={assets.prod1} alt="Product" />
                    <div className="p-3  text-center">
                        <p className="text-gray-800 font-semibold">Product Name</p>
                        <p className="text-gray-500">₹999</p>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default TopProduct