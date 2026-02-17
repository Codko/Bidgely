import React from "react";
import Herosection from "./hero-section";

const Herobackground = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen relative ">
      <div
        style={{
          backgroundImage: `url("/assets/images/banner.svg")`,
        }}
        className="bg-cover bg-center bg-no-repeat min-h-screen w-full flex flex-col items-end justify-between py-4 "
      >
        {children}
      </div>
    </div>
  );
};

export default Herobackground;
