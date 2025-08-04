
import React, { useState, useEffect, useRef } from 'react';
import { SPACE_IMAGES } from "@/lib/config";

const Space: React.FC = () => {
  const spaceImages = SPACE_IMAGES;

  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % spaceImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? spaceImages.length - 1 : prevIndex - 1
    );
  };

  // Setup autoplay
  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 4000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Pause autoplay on hover
  const pauseAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  // Resume autoplay
  const resumeAutoplay = () => {
    intervalRef.current = setInterval(nextSlide, 4000);
  };

  return (
    <section className="section-padding bg-barbershop-dark">
      <div className="container mx-auto">
        <h3 className="section-subtitle">AMBIENTE</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Nosso Espaço</h2>
        
        <div 
          className="carousel-container mt-12"
          onMouseEnter={pauseAutoplay}
          onMouseLeave={resumeAutoplay}
        >
          <div className="relative max-w-5xl mx-auto">
            {/* Navigation arrows */}
            <button 
              onClick={prevSlide} 
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
              aria-label="Previous slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              onClick={nextSlide} 
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-70"
              aria-label="Next slide"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Images */}
            <div className="relative h-[500px] overflow-hidden rounded-xl">
              {spaceImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute top-0 w-full h-full transition-opacity duration-500 ${
                    index === currentIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`Interior da Barbearia Upscale ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            
            {/* Indicators */}
            <div className="flex justify-center mt-6">
              {spaceImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 mx-2 rounded-full ${
                    index === currentIndex ? 'bg-barbershop-gold' : 'bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Space;
