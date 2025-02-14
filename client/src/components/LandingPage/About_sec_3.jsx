import React from 'react';
import about_theme from "../../assets/landing_page/about_theme.png";

function About_sec_3() {
  return (
    <div className='flex flex-col items-center justify-start w-full px-4 sm:px-5 mt-20 md:px-20 py-4 sm:py-6 md:py-20'>
      <div className="bg-white rounded-2xl sm:rounded-3xl w-full   pb-4">
        <div className="bg-transparent rounded-2xl sm:rounded-3xl overflow-hidden w-full h-full ">
          <img
            src={about_theme}
            alt="About 2025 Theme"
            className="w-full h-full object-cover  rounded-2xl sm:rounded-3xl shadow-md sm:shadow-lg
                       transform hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default About_sec_3;