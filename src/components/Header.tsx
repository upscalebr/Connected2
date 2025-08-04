
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-barbershop-darker bg-opacity-95 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <a href="#" className="text-white text-xl font-bold">
          <span>Connected Barber </span>
          <span className="text-barbershop-gold">Studio ®</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {['Home', 'Sobre', 'Equipe', 'Serviços', 'Galeria', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-white hover:text-barbershop-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <Button 
            onClick={() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-black"
          >
            Agendar
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden text-white p-2"
          aria-label="Toggle mobile menu"
        >
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-barbershop-darker bg-opacity-95 z-50 md:hidden animate-fade-in">
          <div className="flex justify-end p-4">
            <button 
              onClick={toggleMobileMenu} 
              className="text-white p-2"
              aria-label="Close mobile menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col items-center gap-8 py-8">
            {['Home', 'Sobre', 'Equipe', 'Serviços', 'Galeria', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-white text-xl hover:text-barbershop-gold transition-colors"
                onClick={toggleMobileMenu}
              >
                {item}
              </a>
            ))}
            <Button 
              onClick={() => {
                document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
                toggleMobileMenu();
              }}
              className="bg-barbershop-gold hover:bg-barbershop-gold/90 text-black mt-4"
            >
              Agendar
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
