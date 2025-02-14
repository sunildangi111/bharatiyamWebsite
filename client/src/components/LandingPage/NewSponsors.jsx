import React from "react";
import { Link } from "react-router-dom";
import View_more from "../../assets/landing_page/viewmore.png";


const sponsors = [
  { id: 2, name: "Samsung", image: "images/samsung.png" },
  { id: 3, name: "IBM", image: "images/ibm.png" },
  { id: 4, name: "Domino's", image: "images/dominos.png" },
  { id: 5, name: "Indian Oil", image: "images/oil.png" },
  { id: 6, name: "SBI", image: "images/sbi.png" },
  { id: 7, name: "Red Bull", image: "images/redbull.png" },
  { id: 12, name: "HSBC", image: "images/hsbc.png" },
];
function NewSponsors() {
  // Generate an array of image paths
  const sponsorLogos = Array.from({ length: 22 }, (_, i) => `/sponsors/pngwing.com (${i + 1}).png`);

  return (
    <div className="flex flex-col items-center py-10 space-y-20">
      <h2 className="text-white text-6xl font-jersey-25 mb-8 text-center">NEW SPONSORS</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-6xl px-4">
        {sponsors.map((sponsor, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md flex justify-center items-center p-2">
            <img src={sponsor.image} alt={`Sponsor ${index + 1}`} className="w-20 h-20 object-contain" />
          </div>
        ))}
      </div>
      <Link to="/sponsor" className="w-full md:w-2/3 lg:w-1/3 mt-8 lg:mt-10 mb-10 lg:mb-20 px-4 lg:ml-auto">
                <img
                    src={View_more}
                    alt="View More"
                    className="w-full h-auto cursor-pointer hover:opacity-80 transition-opacity"
                />
            </Link>
    </div>
  );
}

export default NewSponsors;