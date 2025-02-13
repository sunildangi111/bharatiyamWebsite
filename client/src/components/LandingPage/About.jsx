import React from 'react';
import Bhartiyam_logo from "../../assets/landing_page/Bhartiyam_logo.png";

const About = () => {
  return (
    <div className="w-full min-h-screen p-4 sm:p-6 md:p-8 lg:p-10">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row gap-0">
          {/* Left Orange Card */}
          <div className="w-full md:w-1/2 bg-[#ff4400] rounded-3xl p-6 sm:p-8 flex flex-col">
            <h1 className="font-jersey-25 tracking-wide text-4xl sm:text-5xl lg:text-6xl mb-6 text-black">
              About Bhartiyam
            </h1>
            <div className="flex-grow overflow-hidden bg-black rounded-2xl">
              <img
                src={Bhartiyam_logo}
                alt="Bhartiyam Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Right White Card */}
          <div className="w-full md:w-1/2 bg-white rounded-3xl p-6 sm:p-8">
            <div className="text-black space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">
                The Annual Techno-Cultural
              </h2>
              <p className="text-sm sm:text-base">
                Fest of Bharati Vidyapeeth (deemed to be university) College of Engineering,
                Pune is a magical experience where students collaborate and synergize to bring
                forth a dream filled with events, activities, and competitions.
              </p>
              <p className="text-sm sm:text-base">
                The art circle and the technical clubs come together on a college level,
                bringing forth a display of organised beauty and awe. Each year it attracts
                a crowd of over 3000+ students from all over Pune.
              </p>
              <p className="text-sm sm:text-base">
                Bharatiyam is not just a festival but is a melting pot of ideas, cultures,
                and passions, where every participant and volunteer gets a chance to showcase
                their unique skills. From thrilling technical competitions and mesmerising
                cultural performances to innovative exhibitions and workshops, Bharatiyam has
                a place for it all.
              </p>
              <p className="text-sm sm:text-base">
                The vibrant energy and unbeatable beauty leaves behind an unforgettable mark
                of memory for every individual.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;