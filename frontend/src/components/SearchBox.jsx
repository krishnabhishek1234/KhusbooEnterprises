import React, { useState } from "react";

const SearchBox = () => {
  return (
    <input
      className="border border-gray-300 w-full max-w-[160px] sm:max-w-[200px] md:max-w-[350px] lg:max-w-[500px] xl:max-w-[1150px] p-2 rounded-md transition-all duration-300 focus:ring-2 focus:ring-blue-400 outline-none"
      placeholder="Search"
      type="text"
    />
  );
};

export default SearchBox;
