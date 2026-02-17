"use client";
import { useChatBot } from "@/hooks/use-chat";
import React from "react";
import { Filter, Settings, Share2 } from "lucide-react";

const Chatdetailsroom = () => {
  const isChatDetailsOpen = useChatBot((state) => state.isChatDetailsOpen);
  return (
    <div
      className={`absolute bottom-2 left-2 md:w-[68%] h-[88vh] rounded-3xl chatroom-bg overflow-hidden transition-all duration-300 ease-in-out z-50 flex flex-col ${
        isChatDetailsOpen
          ? "opacity-100 scale-100 translate-x-0"
          : "opacity-0 scale-95 translate-x-10 pointer-events-none"
      }`}
    >
      {/* Fixed Header */}
      <div className="bg-[#b9c6d2] w-full rounded-t-2xl py-6 px-4 flex justify-between items-center flex-shrink-0">
        <h1 className="text-xl font-bold text-white">Bidgely Visual Guide</h1>
        <div className="flex items-center gap-4 text-white">
          <div className="flex items-center px-2 gap-4 border-2 border-[#AAAAAA] rounded-lg py-1 font-poppins text-[#6C6C6C] active:scale-95 hover:cursor-pointer">
            <Filter />
            <h1>Filter Results</h1>
          </div>
          <div className="flex items-center px-2 gap-4 border-2 border-[#AAAAAA] rounded-lg py-1 font-poppins text-[#6C6C6C] active:scale-95 hover:cursor-pointer">
            <Settings />
          </div>
          <div className="flex items-center px-2 gap-4 border-2 border-[#AAAAAA] rounded-lg py-1 font-poppins text-[#6C6C6C] active:scale-95 hover:cursor-pointer">
            <Share2 />
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <img src="/assets/images/chats.png" alt="" />
      </div>
    </div>
  );
};

export default Chatdetailsroom;
