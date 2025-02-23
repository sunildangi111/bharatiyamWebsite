import React from "react";
import { motion } from "framer-motion";
import about_bhartiyam from "../../assets/landing_page/about_bhartiyam.png";
import View_more from "../../assets/landing_page/View_more.png";
import Cards from "../EvenCard";
import event1 from "../../assets/events/cultural.webp"
import event2 from "../../assets/events/euphoria.jpeg"
import event3 from "../../assets/events/arcade.jpeg"
import event4 from "../../assets/events/lc.jpg"
import event5 from "../../assets/events/raag_rang_poster.png"
import event6 from "../../assets/events/BitBlaze_Poster.jpg"
import event7 from "../../assets/events/malang-rangotsav.png"
import event8 from "../../assets/events/tech_carnival_poster.png"
import event9 from "../../assets/events/Copy_of_The_Debate_Arena.png"
import event10 from "../../assets/events/gdg_poster.jpeg"
import event11 from "../../assets/events/techno_poster.jpg"
import event12 from "../../assets/events/research_poster.jpg"
import event13 from "../../assets/events/vigyanam_poster.png"
import event14 from "../../assets/events/Unscripted_poster.png"
import { useNavigate } from "react-router-dom";

function Events() {

  const navigate = useNavigate();

  const cardVariants = {
    offscreen: {
      opacity: 0,
      y: 50,
    },
    onscreen: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.9,
      },
    },
  };

  const event_data = [
    {
      title: "Cultural Night",
      date: "Feb 28, 2025",
      location: "Location 1",
      image: event1,
      description: "Description 1",
    },
    {
      title: "Unscripted : Standup Comedy Show",
      date: "Feb 26, 2025",
      location: "Location 1",
      image: event14,
      description: "Description 1",
    },
    {
      title: "Fashion Euphoria",
      date: "FEB 28, 2025",
      location: "Location 2",
      image: event2,
      description: "Description 2",
    },
    {
      title: "Arcade",
      date: "March 2, 2025",
      location: "Location 3",
      image: event3,
      description: "Description 3",
    },
    {
      title: "Bayaan",
      date: "March 3, 2025",
      location: "Location 4",
      image: event4,
      description: "Description 4",
    },
    {
      title: "Raag Rang",
      date: "March 4, 2025",
      location: "Location 5",
      image: event5,
      description: "Description 5",
    },
    {
      title: "BitBlaze",
      date: "March 5, 2025",
      location: "Location 6",
      image: event6,
      description: "Description 6",
    },
    {
      title: "Rangotsav",
      date: "March 5, 2025",
      location: "Location 6",
      image: event7,
      description: "Description 6",
    },
    {
      title: "Tech Carnival",
      date: "March 5, 2025",
      location: "Location 6",
      image: event8,
      description: "Description 6",
    },
    {
      title: "The Debate Arena",
      date: "March 5, 2025",
      location: "Location 6",
      image: event9,
      description: "Description 6",
    },
    {
      title: "Code With Comedy",
      date: "March 5, 2025",
      location: "Location 6",
      image: event10,
      description: "Description 6",
    },
    {
      title: "Techno Kshetra",
      date: "March 5, 2025",
      location: "Location 6",
      image: event11,
      description: "Description 6",
    },
    {
      title: "Research Paper",
      date: "March 5, 2025",
      location: "Location 6",
      image: event12,
      description: "Description 6",
    },
    {
      title: "Eureka Effect",
      date: "March 5, 2025",
      location: "Location 6",
      image: event13,
      description: "Description 6",
    },
  ]

  return (
    <div className="text-white min-h-screen flex flex-col items-center p-4 md:p-6 lg:p-10 relative">
      {/* Title */}
      <div className="w-full md:w-3/4 lg:w-2/5 px-4 md:px-6 lg:px-10 mb-5 lg:ml-0">
        <h2 className="font-jersey-25 text-4xl md:text-5xl lg:text-7xl text-center">Events</h2>
      </div>

      {/* Grid Container for Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full max-w-6xl px-4">
        {event_data
          .map((_, index) => (
            <motion.div
              key={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
              className="group relative flex justify-center"
            >
              <Cards title={_.title} 
              img_url={_.image} 
              />
            </motion.div>
          ))}
      </div>

    {/* View More Button */}
    <div className="w-full md:w-3/4 lg:w-1/3 mt-8 lg:mt-10 mb-10 lg:mb-20 px-4 lg:ml-auto">
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          navigate("/events");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            navigate("/events");
          }
        }}
        className="w-full p-0 border-none bg-transparent"
      >
        <img
          src={View_more}
          alt="View More"
          className="w-full h-auto cursor-pointer hover:opacity-80 transition-opacity"
        />
      </div>
    </div>
    </div>
  );
}

export default Events;