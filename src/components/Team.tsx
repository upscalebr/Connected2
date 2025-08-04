import React, { useState, useEffect, useRef } from 'react';
import { TEAM_MEMBERS } from "@/lib/config";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const Team: React.FC = () => {
  const teamMembers: TeamMember[] = [{
    name: "Neto Connected",
    role: "Fundador & Master Barber",
    image: TEAM_MEMBERS.NETO_CONNECTED
  }, {
    name: "LAC",
    role: "Senior Barber",
    image: TEAM_MEMBERS.LAC
  }, {
    name: "Luiz Cabelinho",
    role: "Barber Specialist",
    image: TEAM_MEMBERS.LUIZ_CABELINHO
  }, {
    name: "Vini do Corte",
    role: "Barber",
    image: TEAM_MEMBERS.VINI_DO_CORTE
  }];
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const nextSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % teamMembers.length);
  };
  const prevSlide = () => {
    setCurrentIndex(prevIndex => prevIndex === 0 ? teamMembers.length - 1 : prevIndex - 1);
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

  // Function to handle image error and set fallback
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = TEAM_MEMBERS.FALLBACK_IMAGE; // Default fallback image
    target.onerror = null; // Prevent infinite loop if fallback also fails
  };
  return (
    <section id="team" className="py-20 bg-barbershop-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-barbershop-gold mb-4">Nossa Equipa</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Conheça os mestres barbeiros que fazem da Connected Barber Studio um lugar especial
          </p>
        </div>

        <div 
          className="relative overflow-hidden"
          onMouseEnter={pauseAutoplay}
          onMouseLeave={resumeAutoplay}
        >
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {teamMembers.map((member, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <div className="bg-barbershop-secondary rounded-lg p-8 text-center mx-4">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-barbershop-gold">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-barbershop-gold mb-2">{member.name}</h3>
                  <p className="text-gray-300">{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-barbershop-gold text-barbershop-dark p-2 rounded-full hover:bg-opacity-80 transition-colors"
            aria-label="Previous team member"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-barbershop-gold text-barbershop-dark p-2 rounded-full hover:bg-opacity-80 transition-colors"
            aria-label="Next team member"
          >
            →
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {teamMembers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-barbershop-gold' : 'bg-gray-600'
                }`}
                aria-label={`Go to team member ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Team;