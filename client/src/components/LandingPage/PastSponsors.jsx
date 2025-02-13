import React, { useEffect, useRef } from "react";
import past_sponsor from "../../assets/landing_page/past_sponsor.jpg";
import { gsap } from "gsap";

function PastSponsors() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    // Duplicate the images inside the container
    const items = container.children;
    for (let i = 0; i < 3; i++) {
      container.appendChild(items[i].cloneNode(true)); // Clone existing items
    }

    gsap.to(container, {
      x: "-100%", // Move left by full width
      duration: 190, // Speed of scrolling
      ease: "linear",
      repeat: -1, // Infinite loop
    });
  }, []);

  return (
    <div className="flex flex-col items-center space-y-16 py-20 md:py-40 overflow-hidden">
      <h2 className="text-white text-4xl md:text-6xl font-jersey-25 mb-8 text-center px-4">PAST SPONSORS</h2>
      
      {/* Scrolling container */}
      <div className="relative w-full overflow-hidden">
        <div ref={containerRef} className="flex w-max whitespace-nowrap">
          {/* Initial images (will be duplicated automatically) */}
          <img src={past_sponsor} alt="Past Sponsors" className="h-[25vh] object-cover " />
          <img src={past_sponsor} alt="Past Sponsors" className="h-[25vh] object-cover " />
          <img src={past_sponsor} alt="Past Sponsors" className="h-[25vh] object-cover " />
        </div>
      </div>
    </div>
  );
}

export default PastSponsors;
