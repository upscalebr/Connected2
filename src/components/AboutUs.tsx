import React from 'react';
import { Button } from "@/components/ui/button";
import { ABOUT_US_FOUNDER_IMAGE } from "@/lib/config";

const AboutUs: React.FC = () => {
  return <section id="sobre" className="section-padding bg-barbershop-darker">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="md:order-1 order-1">
            <img src={ABOUT_US_FOUNDER_IMAGE} alt="Melhor barbearia em Lisboa - Fundador do Connected Barber Studio" className="w-full h-auto rounded-xl shadow-lg" />
          </div>
          <div className="md:order-2 order-2">
            <h3 className="uppercase text-sm tracking-widest text-barbershop-gold mb-2">CONHEÇA A NOSSA HISTÓRIA

          </h3>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 relative">
              Sobre Nós
              <span className="block h-1 bg-barbershop-gold w-24 mt-4 mb-6"></span>
            </h2>
            <p className="text-lg mb-6 leading-relaxed">
              Somos uma barbearia em Lisboa centro especializada em corte de cabelo masculino, design de barba e tratamentos capilares. Criamos um espaço pensado para o homem moderno, oferecendo serviços de barbearia com excelência e produtos para barba de qualidade superior.
            </p>
            <div className="mb-8">
              <h4 className="text-xl font-bold mb-1">
                Neto Connected
              </h4>
              <p className="text-barbershop-gold">
                Fundador & Master Barber
              </p>
            </div>
            <Button variant="outline" className="border-barbershop-gold text-barbershop-gold hover:bg-barbershop-gold hover:bg-opacity-10">
              Conheça nossa equipe
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutUs;