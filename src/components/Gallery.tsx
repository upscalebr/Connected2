
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { GALLERY_IMAGES } from "@/lib/config";

const Gallery: React.FC = () => {
  const galleryImages = GALLERY_IMAGES;

  return (
    <section id="galeria" className="section-padding bg-barbershop-dark">
      <div className="container mx-auto">
        <h3 className="section-subtitle">NOSSOS TRABALHOS</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Galeria</h2>
        
        {/* Desktop Grid */}
        <div className="mt-12 hidden md:grid grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div key={`desktop-${index}`} className="overflow-hidden rounded-lg">
              <img 
                src={image} 
                alt={`Corte de cabelo ${index + 1}`} 
                className="w-full h-80 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="mt-12 md:hidden">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {galleryImages.map((image, index) => (
                <CarouselItem key={`mobile-${index}`} className="md:basis-1/2 lg:basis-1/3">
                  <div className="overflow-hidden rounded-lg h-60 md:h-80">
                    <img
                      src={image}
                      alt={`Corte de cabelo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex absolute left-2 bg-black/50 hover:bg-black/70 text-white border-none" />
            <CarouselNext className="hidden sm:flex absolute right-2 bg-black/50 hover:bg-black/70 text-white border-none" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
