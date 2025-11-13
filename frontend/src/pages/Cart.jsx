import React from "react";
import { assets } from "../assets/assets";

const Cart = () => {
    return (
        <div className="flex justify-center items-center min-h-[80vh] p-4 sm:p-6 md:p-14">
            <div className="flex flex-col items-center border border-gray-300 rounded-xl p-6 sm:p-8 md:p-10 shadow-xl w-full max-w-sm sm:max-w-md md:max-w-lg text-center">
                <img className="w-40 sm:w-48 md:w-60" src={assets.emptycart} alt="" />
                <p className="mt-3 text-lg sm:text-xl md:text-2xl font-medium">Your cart is empty!</p>
                <button className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white rounded py-2 px-8 sm:px-10 mt-5 text-sm sm:text-base">
                    Shop now
                </button>
            </div>
        </div>

    )
}
export default Cart