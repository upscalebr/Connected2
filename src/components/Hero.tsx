import React from 'react';
import { Button } from "@/components/ui/button";
import { HERO_VIDEO } from "@/lib/config";

const Hero: React.FC = () => {
  return <section id="home" className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/70"></div>
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Connected Barber <span className="text-barbershop-gold">Studio ®</span><br />
          
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Muito mais que um corte, é conexão</p>
        <div className="flex justify-center">
          <Button onClick={() => document.getElementById('agendamento')?.scrollIntoView({
          behavior: 'smooth'
        })} className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-black text-lg py-6 px-8">
            Agendar agora
          </Button>
        </div>
      </div>
    </section>;
};
export default Hero;