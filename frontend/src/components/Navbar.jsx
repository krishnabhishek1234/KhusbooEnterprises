import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import SearchBox from "./SearchBox";

const Navbar = () => {
  const navigate = useNavigate();

  const handleCartClick = () => {
    // const token = localStorage.getItem("token");

    // if (token) {
      
      navigate("/cart");
    // } else {
      
    //   localStorage.setItem("redirectAfterLogin", "/cart");
    //   navigate("/login");
    // }
  };

  return (
    <>

      <div className="fixed top-0 left-0 w-full bg-white z-50 shadow-md">
        <div className="flex justify-between items-center border-b border-b-gray-300 px-3 sm:px-6 md:px-10 py-3 gap-3">


          <img
            onClick={() => navigate("/")}
            className="w-24 sm:w-32 md:w-44 cursor-pointer flex-shrink-0"
            src={assets.logo}
            alt="Logo"
          />


          <div className="flex-1 mx-2">
            <SearchBox />
          </div>


          <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
            <NavLink to="/login">
              <div className="cursor-pointer text-center">
                <img
                  className="h-6 sm:h-7 mx-auto"
                  src={assets.login}
                  alt="Login"
                />
                <p className="text-xs sm:text-sm">Login</p>
              </div>
            </NavLink>

            <div
              onClick={handleCartClick}
              className="cursor-pointer text-center"
            >
              <img
                className="h-6 sm:h-7 mx-auto"
                src={assets.cart}
                alt="Cart"
              />
              <p className="text-xs sm:text-sm">Cart</p>
            </div>
          </div>
        </div>
      </div>


      <div className="pt-20"></div>
    </>
  );
};

export default Navbar;
