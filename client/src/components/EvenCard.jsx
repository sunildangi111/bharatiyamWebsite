import React from 'react';
import { Instagram } from 'lucide-react';
import Bhartiyam_logo from '../assets/landing_page/Bhartiyam_logo.png';

const Cards = ({ pinkPrimary, title, description, img_url, date, location }) => {
  const mainColor = pinkPrimary ? 'bg-pink-300' : 'bg-white';
  const hoverColor = pinkPrimary ? '#FFFFFF' : '#f9a8d4';

  // let text_box_1 = text_1 || "About Bharatiyam";
  // let description_box = description || "Event Description";
  // let image_src_box = image_src || Bhartiyam_logo;
  // let insta_link_box = insta_link || "https://www.linkedin.com/in/ricky-kapoor-538818314/";

  return (
    <div className={`relative hover:transition duration-300 ease-in-out border-black border-l-2`} style={{ backgroundColor: hoverColor }}>
      <div className="group relative">
        {/* Main card */}
        <div className={`w-[260px] h-[380px] ${mainColor} border-2 overflow-hidden transform transition-all duration-300 ease-in-out group-hover:-translate-x-2 group-hover:-translate-y-2 relative`}>
          {/* Image Section */}
          <div className="flex justify-center align-center h-[300px] p-2 w-full">
            <div className="w-[250px] h-full">
              <img
                src={img_url}
                alt="Bharatiyam event Logo"
                className="w-full h-full object-cover"
                lazy="loading"
              />
            </div>
          </div>


          
          {/* Content Section */}
          <div className="p-4 text-left">
            <h2 className="text-2xl font-jersey-25 text-gray-900 mb-2">{title}</h2>
            <p className="text-black text-sm mb-4">{description}</p>
            <p className="text-gray-600 text-sm mb-4">{date}</p>
            {/* <p className="text-gray-600 text-sm mb-4">Venue: {location}</p> */}
            <div className="flex justify-between items-center">
              <div className="w-6 h-6">
                {/* Additional content can be added here */}
              </div>
            </div>
          </div>
        </div>
        
        {/* Background that appears on hover */}
        <div className={`absolute top-1 right-0 w-[260px] h-[380px] rounded-lg -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 translate-y-2`} />
      </div>
    </div>
  );
};

export default Cards;