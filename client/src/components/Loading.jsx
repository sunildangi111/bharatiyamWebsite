import React, { useState, useEffect } from 'react';
import Lottie from 'lottie-react';
import loading_indicator from '../assets/animation/loadin-indicator3.json';

const Loading = () => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev.length >= 3) return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <div className="lg:w-1/3 md:w-1/2 sm:w-1/2">
        <Lottie
          animationData={loading_indicator}
          loop={true}
        />
      </div>
      <div className="mt-4 text-2xl font-medium text-white">
        Loading{dots}
      </div>
    </div>
  );
};

export default Loading;