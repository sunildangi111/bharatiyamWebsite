import React from 'react';
import about_theme from "../../assets/landing_page/about_theme.png";

function About_sec_3() {
  return (
    <div className='flex flex-col items-center justify-start w-full px-4 sm:px-6 md:px-10 py-4 sm:py-6 md:py-10'>
      <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-4xl 
                      pb-3 sm:pb-4 md:pb-5
                      mt-8 sm:mt-12 md:mt-16 lg:mt-20">
        <div className="bg-transparent rounded-2xl sm:rounded-3xl overflow-hidden">
          <img
            src={about_theme}
            alt="About 2025 Theme"
            className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-md sm:shadow-lg
                       transform hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default About_sec_3;