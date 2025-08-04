
import React, { useState, useEffect, useRef } from 'react';

interface Testimonial {
  name: string;
  rating: number;
  text: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: "João Silva",
      rating: 5,
      text: "Ambiente incrível e atendimento de primeira. O Marcelo tem um talento especial para cortes personalizados. Saí de lá com um visual totalmente renovado e muitos elogios. Recomendo a todos!"
    },
    {
      name: "Miguel Costa",
      rating: 5,
      text: "Ótima experiência! O espaço é moderno, confortável e sempre limpo. Fiz o tratamento completo de barba e o resultado superou todas as expectativas. Atendimento pontual e profissional."
    },
    {
      name: "Pedro Fernandes",
      rating: 4,
      text: "Barbearia de alto nível em Lisboa. Ambiente sofisticado, bebidas enquanto espera e um corte impecável. A atenção aos detalhes faz toda a diferença. Já virou minha barbearia fixa."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  // Setup autoplay
  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 6000);
    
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
    intervalRef.current = setInterval(nextSlide, 6000);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? "text-barbershop-gold" : "text-gray-500"}>
        ★
      </span>
    ));
  };

  return (
    <section className="section-padding bg-barbershop-darker">
      <div className="container mx-auto">
        <h3 className="section-subtitle">O QUE DIZEM OS CLIENTES</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Depoimentos</h2>
        
        <div 
          className="carousel-container mt-12"
          onMouseEnter={pauseAutoplay}
          onMouseLeave={resumeAutoplay}
        >
          <div className="relative max-w-3xl mx-auto">
            {/* Navigation arrows */}
            <button 
              onClick={prevSlide} 
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 p-2 text-barbershop-gold hover:text-white"
              aria-label="Previous testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button 
              onClick={nextSlide} 
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 p-2 text-barbershop-gold hover:text-white"
              aria-label="Next testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Testimonials */}
            <div className="relative overflow-hidden py-4">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-opacity duration-500 ${
                    index === currentIndex ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'
                  }`}
                >
                  <div className="bg-barbershop-light p-8 rounded-lg text-center">
                    <div className="text-2xl mb-4">{renderStars(testimonial.rating)}</div>
                    <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
                    <p className="font-medium text-barbershop-gold">{testimonial.name}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Indicators */}
            <div className="flex justify-center mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 mx-2 rounded-full ${
                    index === currentIndex ? 'bg-barbershop-gold' : 'bg-gray-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
