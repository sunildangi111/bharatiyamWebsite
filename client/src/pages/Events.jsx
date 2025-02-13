import React from "react";

const eventsData = [
  "/images/background.png",
  "/images/background.png",  
  "/images/background.png",
  "/images/background.png",
  "/images/background.png",
  "/images/background.png",
];

const concertsData = [
  "/images/background.png",
  "/images/background.png",  
  "/images/background.png",
  "/images/background.png",
  "/images/background.png",
  "/images/background.png",
];

const Header = () => {
  return (
    <div className="w-full px-4 sm:px-6 md:px-8">
      <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-6 max-w-7xl mx-auto">
        {[1, 2, 3, 4, 5].map((_, index) => (
          <div 
            key={index}
            className="w-28 h-14 sm:w-44 sm:h-22 md:w-48 md:h-24 lg:w-52 lg:h-28 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/images/eventsHeaderBox.png')" }}
          >
            {index === 0 && (
              <div className="h-full flex items-center justify-center">
                <span className="text-sm sm:text-2xl lg:text-3xl font-jersey-25 text-white">EVENTS</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Section = ({ title, data }) => {
  return (
    <div className="text-center py-10">
      <h2 className="text-3xl lg:text-5xl font-jersey-25  text-white mb-6">{title}</h2>
      <div className="max-w-[90%] md:max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-8 md:px-16">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="aspect-square bg-cover bg-center flex justify-center items-center overflow-hidden"
              style={{ backgroundImage: "url('/images/eventsBox.png')" }}
            >
              <div className="w-[80%] h-[75%] relative">
                <img 
                  src={item} 
                  alt={title} 
                  className="absolute inset-0 w-full h-full object-cover" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Events = () => {
  return (
    <div className="relative bg-cover bg-center min-h-screen py-10" style={{ backgroundImage: "url('/images/background.png')" }}>
      <div className="absolute inset-0 bg-black/40 backdrop-brightness-105"></div>
      <div className="relative z-10">
        <Header />
        <div className="mt-4 sm:mt-8">
          <Section title="EVENTS" data={eventsData} />
          <Section title="CONCERTS" data={concertsData} />
        </div>
      </div>
    </div>
  );
};

export default Events;