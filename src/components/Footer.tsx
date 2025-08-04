
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-barbershop-darker text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <a href="#" className="text-2xl font-bold">
              <span>Connected Barber </span>
              <span className="text-barbershop-gold">Studio ®</span>
            </a>
          </div>
          
          <div className="text-center md:text-right">
            <p>Av salgado senha n1 , 1 - 2660327 Santo Antônio dos cavaleiros - Odivelas/LI</p>
            <p>© {currentYear} Connected Barber Studio ®. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
