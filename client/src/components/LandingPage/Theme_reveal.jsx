import React from "react";
import theme_reveal from "../../assets/landing_page/theme_reveal.png";

function Theme_reveal() {
  return (
    <div
      className="w-full text-white relative flex justify-center items-center 
                    py-8 sm:py-12 md:py-16 lg:py-40 px-4 sm:px-6 md:px-8 mb-15"
    >
      <img
        src={theme_reveal}
        alt="Theme Reveal"
        className="w-full sm:w-4/5 scale-105 md:w-3/4 lg:w-1/2 h-auto
                   rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg"
      />
    </div>
  );
}

export default Theme_reveal;
