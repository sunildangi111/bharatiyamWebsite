import React from "react";
import { motion } from "framer-motion";
import about_bhartiyam from "../../assets/landing_page/about_bhartiyam.png";
import View_more from "../../assets/landing_page/View_more.png";
import Cards from "../EvenCard";
import event1 from "../../assets/events/event1.jpg"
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
      title: "Event 1",
      date: "Feb 28, 2025",
      location: "Location 1",
      image: event1,
      description: "Description 1",
    },
    {
      title: "Event 2",
      date: "March 1, 2025",
      location: "Location 2",
      image: event1,
      description: "Description 2",
    },
    {
      title: "Event 3",
      date: "March 2, 2025",
      location: "Location 3",
      image: event1,
      description: "Description 3",
    },
    {
      title: "Event 4",
      date: "March 3, 2025",
      location: "Location 4",
      image: event1,
      description: "Description 4",
    },
    {
      title: "Event 5",
      date: "March 4, 2025",
      location: "Location 5",
      image: event1,
      description: "Description 5",
    },
    {
      title: "Event 6",
      date: "March 5, 2025",
      location: "Location 6",
      image: event1,
      description: "Description 6",
    },
  ]

  return (
    <div className="text-white min-h-screen flex flex-col items-center p-4 md:p-6 lg:p-10 relative">
      {/* Title */}
      <div className="w-full md:w-3/4 lg:w-2/5 px-4 md:px-6 lg:px-10 mb-5 lg:ml-40">
        <h2 className="font-jersey-25 text-4xl md:text-5xl lg:text-7xl">Event's</h2>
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
              <Cards title={_.title} description={_.description} 
              img_url={_.image} date={_.date}
              location={_.location}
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
          console.log("Button clicked!")
          navigate("/events");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            console.log("Button clicked!");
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