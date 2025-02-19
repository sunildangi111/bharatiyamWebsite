import React from "react";

const mixedData = [
  { type: "department", src: "/images/events_poster/csbs_zez.png", link: "/departments" },
  { type: "department", src: "/images/events_poster/ECSA_poster.jpg", link: "/departments" },
  { type: "department", src: "/images/events_poster/ETSA_ciphir x.jpg", link: "/departments" }, 
  { type: "department", src: "/images/events_poster/Tech_Carnival_Logo.png", link: "/departments" }, 
  { type: "department", src: "/images/events_poster/Izhaar.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/irshaad.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/lc_AmongThem.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/lc.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/Rangbhoomi.png", link: "/clubs" },
  { type: "department", src: "/images/events_poster/raqs_feet_and_fleet.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/raqs_supernova.jpg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/fashion_euphoria_logo.png", link: "/clubs" },
  { type: "department", src: "/images/events_poster/arcade.jpeg", link: "/departments" }, 
  { type: "department", src: "/images/events_poster/Chemical_Perfume.jpg", link: "/departments" }, 
  { type: "department", src: "/images/events_poster/ArthAarambh_.png", link: "/clubs" },
  { type: "department", src: "/images/events_poster/raag_rang.jpeg", link: "/clubs" },
  { type: "department", src: "/images/events_poster/BitBlaze_logo.png", link: "/departments" },
  { type: "department", src: "/images/events_poster/Techno-Kshetra.jpg", link: "/departments" },
  { type: "department", src: "/images/events_poster/VRcade.jpg", link: "/departments" },
  
];

const Header = () => {
  const handleScrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-8">
      <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-6 max-w-7xl mx-auto mt-[45px]">
        {[1, 2 , 3 ,4 ,5].map((_, index) => (
          <div 
            key={index}
            className="w-28 h-14 sm:w-44 sm:h-22 md:w-48 md:h-24 lg:w-52 lg:h-28 bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/images/eventsHeaderBox.png')" }}
            onClick={() => handleScrollToSection(
              index === 0 ? 'events-section' :
              index === 1 ? 'concerts-section' :
              'podcast-section'
            )}
          >
            {index === 0 && (
              <div className="h-full flex items-center justify-center cursor-pointer">
                <span className="text-[2.5vw] sm:text-xl lg:text-3xl font-jersey-25 text-white">COMPETITIONS</span>
              </div>
            )}
            
            {index === 1 && (
              <div className="h-full flex items-center justify-center cursor-pointer">
                <span className="text-[2.5vw] sm:text-xl lg:text-3xl font-jersey-25 text-white">HUMOR FEST</span>
              </div>
            )}

            {index === 2 && (
              <div className="h-full flex items-center justify-center cursor-pointer">
                <span className="text-[2.5vw] sm:text-xl lg:text-3xl font-jersey-25 text-white">PODCAST</span>
              </div>
            )}
            
          </div>
        ))}
      </div>
    </div>
  );
};

const Section = ({ title, data, id }) => {
  const handleImageClick = (link) => {
    window.location.href = link; 
  };

  return (
    <div id={id} className="text-center py-10">
      <h2 className="text-3xl lg:text-5xl font-jersey-25 text-white mb-6">{title}</h2>
      <div className="max-w-[90%] md:max-w-5xl lg:max-w-6xl mx-auto px-4 sm:px-8 md:px-16">
        <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="aspect-square bg-cover bg-center flex justify-center items-center overflow-hidden cursor-pointer"
              style={{ backgroundImage: "url('/images/eventsBox.png')" }}
              onClick={() => handleImageClick(item.link)} 
            >
              <div className="w-[80%] h-[75%] relative">
                <img 
                  src={item.src} 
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
  const concertsData = [
    { type: "club", src: "/images/events_poster/gfg_logo.jpeg", link: "/clubs" },  
    
   
    
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "../../assets/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
  ];

  const PodcastData = [
    { type: "club", src: "/images/events_poster/Podcast.png", link: "/clubs" },  
    
   
    
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "../../assets/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
    // { type: "club", src: "/images/background.png", link: "/clubs" }, 
    // { type: "department", src: "/images/dept.jpg", link: "/departments" }, 
  ];

  return (
    <div className="relative bg-cover bg-center min-h-screen py-10" style={{ backgroundImage: "url('/images/background.png')" }}>
      <div className="absolute inset-0 bg-black/40 backdrop-brightness-105"></div>
      <div className="relative z-10">
        <Header />
        <div className="mt-4 sm:mt-8">
          <Section id="concerts-section" title="HUMOR FEST" data={concertsData} />
          <Section id="events-section" title="COMPETITIONS" data={mixedData} />
          <Section id="podcast-section" title="PODCAST" data={PodcastData} />
        </div>
      </div>
    </div>
  );
};

export default Events;
