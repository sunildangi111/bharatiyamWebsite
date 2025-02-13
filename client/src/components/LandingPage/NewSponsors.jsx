import React from "react";

function NewSponsors() {
  // Generate an array of image paths
  const sponsorLogos = Array.from({ length: 22 }, (_, i) => `/sponsors/pngwing.com (${i + 1}).png`);

  return (
    <div className="flex flex-col items-center py-40 space-y-20">
      <h2 className="text-white text-6xl font-jersey-25 mb-8">NEW SPONSORS</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-6xl px-4">
        {sponsorLogos.map((sponsor, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md flex justify-center items-center p-2">
            <img src={sponsor} alt={`Sponsor ${index + 1}`} className="w-20 h-20 object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewSponsors;