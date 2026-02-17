"use client";
import React, { useState } from "react";
import { Menu } from "lucide-react";
import { useChatBot } from "@/hooks/use-chat";
const ChatbotToggle = () => {
  const { openChatRoom } = useChatBot();
  const isOpen = useChatBot((state) => state.isOpen);

  return (
    <div
      className={`w-16 h-16 md:w-20 md:h-20 bg-[#499CD5] absolute right-4 bottom-4 md:right-10 md:bottom-10 z-50 rounded-tr-full rounded-br-full rounded-bl-full flex items-center justify-center hover:cursor-pointer transition-all duration-300 ${isOpen ? "rotate-0" : "rotate-180"}`}
      onClick={() => {
        openChatRoom();
      }}
    >
      <div
        className={`w-10 h-10 md:w-12 md:h-12 bg-white p-2 rounded-tr-full rounded-br-full rounded-bl-full flex items-center justify-center transition-all hover:scale-105 duration-200`}
      >
        <Menu className="text-[#499CD5]" />
      </div>
    </div>
  );
};

export default ChatbotToggle;
