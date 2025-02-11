import React from 'react';
import past_sponsor from '../../assets/landing_page/past_sponsor.jpg';

function PastSponsors() {
  return (
    <div className="flex flex-col items-center space-y-16 py-20 md:py-40">
      <h2 className="text-white text-4xl md:text-6xl font-jersey-25 mb-8 text-center px-4">PAST SPONSORS</h2>
      <div className="w-full px-4 md:px-20">
        <img 
          src={past_sponsor} 
          alt="Past Sponsors" 
          className='w-full object-cover rounded-lg scale-150 shadow-lg max-w-7xl mx-auto' 
        />
      </div>
    </div>
  );
}

export default PastSponsors;