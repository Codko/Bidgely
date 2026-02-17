import { MoveUpRight } from "lucide-react";
import React from "react";

const Herocontent = () => {
  return (
    <div className="w-full flex flex-col md:flex-row items-center md:items-end mx-auto px-4 md:px-32 gap-8 md:gap-0 pb-20 md:pb-0">
      <div className="w-full md:w-3/4 flex flex-col gap-4 md:gap-8 items-center md:items-start text-center md:text-left">
        <div className="bg-[#71C5FD4D] rounded-4xl w-fit py-2 px-4">
          <h1 className="text-[#71C5FD] font-poppins text-sm md:text-xl">
            GenAI Enhancement
          </h1>
        </div>
        <div className="text-4xl md:text-8xl text-white font-poppins font-bold">
          We Empower Smart Energy Decisions
        </div>
      </div>
      <div className="w-full md:w-[25%] flex flex-col gap-4 md:gap-8 items-center md:items-start text-center md:text-left">
        <div>
          <p className="text-[#CCCCCC] text-base md:text-xl font-poppins ">
            for utilities and their customers by harnessing the power of data
            and analytics to accelerate the clean energy future
          </p>
        </div>
        <div>
          <button className="px-6 py-2 md:px-8 md:py-3 border border-[#499DD5] rounded-4xl text-base md:text-xl text-white font-poppins flex items-center gap-2 hover:cursor-pointer active:scale-95">
            Watch Video
            <MoveUpRight size={18} className="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Herocontent;
