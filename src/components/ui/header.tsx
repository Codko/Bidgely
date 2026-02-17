import React from "react";
import { MoveUpRight } from "lucide-react";
const Header = () => {
  const Navs = [
    "Home",
    "Solutions",
    "Technology",
    "Company",
    "Resources",
    "Events",
  ];
  return (
    <div className="w-full flex flex-col md:flex-row items-center mx-auto justify-between gap-6 md:gap-14 p-4 md:py-4 md:px-10">
      <div>
        <img src="/assets/images/logo.svg" alt="" className="w-32 md:w-auto" />
      </div>
      <div className="w-full md:w-auto overflow-x-auto">
        <ul className="flex items-center justify-center flex-wrap gap-4 md:gap-10 font-poppins text-sm md:text-xl text-white hover:cursor-pointer ">
          {Navs.map((nav) => (
            <li
              key={nav}
              className="hover:scale-110 transition-all duration-200 whitespace-nowrap"
            >
              {nav}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full md:w-auto">
        <button className="w-full md:w-auto justify-center px-6 py-2 md:px-8 md:py-3 border border-[#499DD5] rounded-4xl text-sm md:text-xl text-white font-poppins flex items-center gap-2 hover:cursor-pointer active:scale-95">
          Contact Us
          <MoveUpRight size={18} className="" />
        </button>
        <button className="w-full md:w-auto justify-center px-6 py-2 md:px-8 md:py-3 border border-[#499DD5] rounded-4xl text-sm md:text-xl text-white font-poppins flex items-center gap-2 hover:cursor-pointer active:scale-95">
          See Demo
          <MoveUpRight size={18} className="" />
        </button>
      </div>
    </div>
  );
};

export default Header;
