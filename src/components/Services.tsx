import React, { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
interface Service {
  name: string;
  duration: string;
  price: string;
}
interface ServiceCategory {
  name: string;
  services: Service[];
}
const Services: React.FC = () => {
  const serviceCategories: ServiceCategory[] = [{
    name: "Pacotes Especiais",
    services: [{
      name: "Pack Mensal Corte+Barba",
      duration: "60 min",
      price: "15,00 €"
    }, {
      name: "Pack Mensal 4x Cortes (Apenas para assinantes Pack Cortes 4x Mensais)",
      duration: "60 min",
      price: "A partir de 10,00 €"
    }]
  }, {
    name: "Cortes de Cabelo",
    services: [{
      name: "Corte Infantil - 1 Pente - Careca",
      duration: "30 min",
      price: "10,00 €"
    }, {
      name: "Corte de Cabelo Haircut",
      duration: "50 min",
      price: "12,00 €"
    }]
  }, {
    name: "Serviços de Barba",
    services: [{
      name: "Barba Só Máquina",
      duration: "30 min",
      price: "7,00 €"
    }, {
      name: "Corte + Barba Só com Máquina",
      duration: "60 min",
      price: "17,50 €"
    }, {
      name: "Corte + Pera e Bigode",
      duration: "50 min",
      price: "15,00 €"
    }, {
      name: "Alinhamento / Contornos",
      duration: "20 min",
      price: "10,00 €"
    }]
  }, {
    name: "Tratamentos Especiais",
    services: [{
      name: "Barboterapia",
      duration: "30 min",
      price: "10,00 €"
    }, {
      name: "Corte + Barboterapia (com direito a Toalha quente \"HOT TOWEL\")",
      duration: "60 min",
      price: "20,00 €"
    }, {
      name: "Limpeza de Pele + Black Mask",
      duration: "30 min",
      price: "12,00 €"
    }, {
      name: "Black Mask",
      duration: "10 min",
      price: "5,00 €"
    }]
  }, {
    name: "Coloração & Descoloração",
    services: [{
      name: "Pintura Preto - Black Enhancement",
      duration: "10 min",
      price: "10,00 €"
    }, {
      name: "Descoloração",
      duration: "10 min",
      price: "15,00 €"
    }]
  }, {
    name: "Serviços Adicionais",
    services: [{
      name: "Lavar o Cabelo",
      duration: "10 min",
      price: "2,00 €"
    }]
  }];
  return (
    <section id="services" className="py-20 bg-barbershop-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-barbershop-gold mb-4">Nossos Serviços</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Descubra nossa gama completa de serviços profissionais de barbearia
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {serviceCategories.map((category, categoryIndex) => (
              <AccordionItem 
                key={categoryIndex} 
                value={`category-${categoryIndex}`}
                className="bg-barbershop-dark rounded-lg border border-barbershop-gold/20"
              >
                <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                  <h3 className="text-xl font-semibold text-barbershop-gold">{category.name}</h3>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="space-y-4">
                    {category.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex justify-between items-center p-4 bg-barbershop-secondary rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-white mb-1">{service.name}</h4>
                          <p className="text-gray-400 text-sm">{service.duration}</p>
                        </div>
                        <div className="text-barbershop-gold font-bold text-lg">
                          {service.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
export default Services;