import React from "react";
import Herobackground from "./hero-background";
import Header from "./header";
import Herocontent from "./hero-content";

const Herosection = () => {
  return (
    <div className="w-full min-h-screen">
      <Herobackground>
        <Header />
        <Herocontent />
      </Herobackground>
    </div>
  );
};

export default Herosection;
