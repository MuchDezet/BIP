import React from 'react';
import { useEffect, useState } from 'react';

export default function Bar() {
  // English words by default
  const trustWords = [
    "TRUST",
    "TRANSPARENCY",
    "RELIABILITY",
    "QUALITY SERVICE",
    "INTEGRITY",
    "EXCELLENCE",
    "COMMITMENT",
    "CUSTOMER SATISFACTION",
    "GENUINE PRODUCT",
    "HONESTY"
  ];
  
  // Menggunakan state dan useEffect untuk efek yang lebih smooth
  const [position, setPosition] = useState(0);
  
  useEffect(() => {
    const animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [position]);
  
  const animate = () => {
    setPosition((prevPos) => {
      // Reset position jika sudah bergeser terlalu jauh
      if (prevPos <= -50) {
        return 0;
      }
      return prevPos - 0.008; // Kecepatan scroll yang sangat lambat
    });
  };

  return (
    <div className="w-full bg-red-600 overflow-hidden py-4 relative">
      {/* Gradient overlay untuk efek fade di ujung */}
      <div className="absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-red-600 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-red-600 to-transparent z-10"></div>
      
      {/* Container untuk marquee */}
      <div className="relative flex items-center">
        <div 
          className="whitespace-nowrap flex items-center"
          style={{ transform: `translateX(${position}%)` }}
        >
          {trustWords.map((word, index) => (
            <div key={index} className="flex items-center">
              <span className="text-white font-bold text-xl uppercase tracking-wider px-6">
                {word}
              </span>
              <span className="text-blue-500 text-2xl mx-2">★</span>
            </div>
          ))}
          
          {/* Duplicated content for seamless loop */}
          {trustWords.map((word, index) => (
            <div key={`dup-${index}`} className="flex items-center">
              <span className="text-white font-bold text-xl uppercase tracking-wider px-6">
                {word}
              </span>
              <span className="text-blue-500 text-2xl mx-2">★</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Shadow effect for depth */}
      <div className="absolute top-0 left-0 w-full h-full shadow-inner pointer-events-none"></div>
    </div>
  );
}