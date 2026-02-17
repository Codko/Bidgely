"use client";
import { useChatBot } from "@/hooks/use-chat";
import { ChevronDown, Send } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

const Chatroom = () => {
  const isChatRoom = useChatBot((state) => state.isOpen);
  const isChatDetailsOpen = useChatBot((state) => state.isChatDetailsOpen);
  const { openChardetails, closeChatRoom } = useChatBot();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    openChardetails();

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I've analyzed your request. Here are the details you asked for.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const dummyQuestions = [
    "Show me my energy usage",
    "Why is my bill high?",
    "Tips to save energy",
  ];

  const handleDummyClick = (question: string) => {
    setInputText(question);
    // Optional: auto-send on click
    // handleSendMessage();
    // Ideally we want to set text then maybe user sends or auto-send.
    // User request: "on clcking on it the message go inside the chat room" -> implies auto-send behavior

    // Let's implement auto-send for dummy click
    const userMessage: Message = {
      id: Date.now().toString(),
      text: question,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    openChardetails();

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Here is the information about "${question}".`,
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div
      className={`absolute bottom-4 right-4 w-[90%] transition-all duration-300 ease-in-out z-50 flex flex-col items-center gap-4 md:gap-6 ${isChatDetailsOpen ? "md:w-[30%] md:bottom-2 md:right-2" : "md:w-[45%] md:bottom-10 md:right-36"} h-[80%] md:h-[88vh]  chatroom-bg rounded-t-3xl rounded-bl-3xl ${
        isChatRoom
          ? "opacity-100 scale-100 translate-y-0"
          : "opacity-0 scale-95 translate-y-10 pointer-events-none"
      }`}
    >
      <div className="bg-[#499DD5] w-full rounded-t-2xl py-6 px-4 flex justify-between items-center flex-shrink-0">
        <h1 className="text-xl font-bold text-white">Bidgely AI Assistant</h1>
        <div className="flex items-center gap-4 text-white">
          <img src="/assets/images/customer.svg" alt="" />
          <ChevronDown onClick={closeChatRoom} className="cursor-pointer" />
        </div>
      </div>

      <div className="w-full h-full flex flex-col overflow-hidden">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-8 p-4">
            <div className="flex flex-col items-center gap-4">
              <img src="/assets/images/bot.svg" alt="" />
              <h1 className="text-2xl md:text-4xl font-poppins font-bold text-[#3A3A3A] text-center">
                How can I help you?
              </h1>
            </div>
            <div className="flex flex-wrap justify-center gap-2 w-full">
              {dummyQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleDummyClick(q)}
                  className="bg-white border border-[#499DD5] text-[#499DD5] px-4 py-2 rounded-full hover:bg-[#499DD5] hover:text-white hover:cursor-pointer active:scale-95 transition-colors text-sm md:text-base"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[80%] ${
                  msg.sender === "user"
                    ? "self-end flex-row-reverse"
                    : "self-start flex-row"
                }`}
              >
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.sender === "user"
                      ? "bg-[#499DD5] text-white"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  {msg.sender === "user" ? (
                    <span className="font-bold text-sm md:text-base">C</span>
                  ) : (
                    <img
                      src="/assets/images/bot.svg"
                      alt="AI"
                      className="w-6 h-6"
                    />
                  )}
                </div>
                <div
                  className={`p-3 rounded-2xl text-sm md:text-base ${
                    msg.sender === "user"
                      ? "bg-[#499DD5] text-white rounded-tr-none"
                      : "bg-white border border-gray-200 text-[#3A3A3A] rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}

        <div className="w-full px-4 md:px-10 py-4 flex-shrink-0 relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full rounded-2xl outline-none border-none shadow-sm h-14 relative p-4 pr-12 text-xl font-poppins"
            placeholder="Type Here"
          />
          <Send
            className="absolute text-[#499DD5] right-8 md:right-16 top-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform"
            size={30}
            onClick={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default Chatroom;
