import React from "react";
import astronaut from "../assets/landing_page/astronaut.jpeg";
import astronaut_final from "../assets/landing_page/astronaut_final.png";
import Bhartiyam_logo from "../assets/landing_page/Bhartiyam_logo.png";
import space_ship from "../assets/landing_page/space_ship.jpeg";
import Event_Highlight from "../components/LandingPage/Event_Highlight";
import Events from "../components/LandingPage/Events";
import About from "../components/LandingPage/About";
import About_sec_2 from "../components/LandingPage/About_sec_2";
import About_sec_3 from "../components/LandingPage/About_sec_3";
import Theme_reveal from "../components/LandingPage/Theme_reveal";
import WordFromPrincipal from "../components/LandingPage/WordFromPrincipal";
import NewSponsors from "../components/LandingPage/NewSponsors";
import PastSponsors from "../components/LandingPage/PastSponsors";
import TeamPage from "../components/LandingPage/TeamPage";
import ContactPage from "../components/LandingPage/ContactPage";
import group74 from "../assets/images/TeamPage/Group 74.png";
import { useNavigate } from "react-router-dom";
const Home = () => {
  const navigate = useNavigate();
  const handleNavClick = (path) => {
    navigate(`/${path}`);
  };

  return (
    <div className="bg-gradient-to-b from-[#000] via-[#551991] to-[#c73c6a] min-h-screen w-full text-white relative">
      <div className="flex flex-col items-center justify-center px-4 py-6 space-y-4">
        {/* Logo Section */}
        <div className="relative w-full flex justify-center items-center">
          {/* Space Station (Left) */}
          <div className="absolute left-0 w-1/3 sm:w-1/4 md:w-1/3 animate-slideInFromLeft block 
                        opacity-50 sm:opacity-75 scale-75 sm:scale-100 -ml-6 sm:ml-0">
            <img
              src={space_ship}
              alt="Space station"
              className="w-full"
            />
          </div>

          {/* Centered Logo */}
          <div className="z-10 w-full sm:w-3/4 md:w-1/2 text-center animate-scaleUp duration-1000 delay-500 
                        px-8 sm:px-0">
            <img
              src={Bhartiyam_logo}
              alt="Bharatiyam Logo"
              className="w-full"
            />
          </div>

          {/* Astronaut (Right) */}
          <div className="absolute right-0 w-1/3 sm:w-1/4 md:w-1/3 z-10 mt-10 animate-slideInFromRight block 
                        opacity-50 sm:opacity-100 scale-75 sm:scale-100 -mr-6 sm:mr-0">
            <img
              src={astronaut_final}
              alt="Astronaut"
              className="w-full"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center space-x-4 md:space-x-6 z-10 mt-8 sm:mt-4">
        <button
          onClick={() => handleNavClick("login")}
          className="bg-white font-jersey-25 tracking-wider text-black px-4 sm:px-6 md:px-10 py-2 
             rounded-sm text-lg sm:text-xl md:text-2xl font-bold hover:bg-gray-200 transition-colors"
          >
          Register
        </button>
        <button
          onClick={() => handleNavClick("login")}
          className="bg-white font-jersey-25 tracking-wider text-black px-4 sm:px-6 md:px-10 py-2 
             rounded-sm text-lg sm:text-xl md:text-2xl font-bold hover:bg-gray-200 transition-colors"
          >
          Login
        </button>
        </div>

        {/* Event Highlight Section */}
        <div className="text-center mt-8 md:mt-16 space-y-2 pt-10 md:pt-20 pb-6 md:pb-10">
          <h2 className="text-white text-4xl md:text-6xl font-bold">2024</h2>
          <h3 className="text-white text-2xl md:text-4xl font-bold">Event Highlights</h3>
          <p className="text-gray-300 text-sm md:text-lg max-w-2xl mx-auto">
            This year the event happening on 28 February 2025 and 1 March 2025.
          </p>
        </div>

        <Event_Highlight />
        <Events />

        {/* Gradient Background Section */}
        <div className="space-y-2 w-full">
          <About />
          <About_sec_2 />
          <About_sec_3 />
          <Theme_reveal />
          <WordFromPrincipal />
          <NewSponsors />
          <PastSponsors />
          <TeamPage />
          <ContactPage />

        </div>
      </div>
      <div className="flex justify-center mt-[-20%]">
        <img
          src={group74}
          alt="Above Footer Image"
          className="w-full h-full object-cover mb-[-2%]"
        />
      </div>
    </div>
  );
};

export default Home;