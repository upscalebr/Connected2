
import React from 'react';

const Location: React.FC = () => {
  return (
    <section className="section-padding bg-barbershop-dark">
      <div className="container mx-auto">
        <h3 className="section-subtitle">ONDE ESTAMOS</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Localização</h2>
        
        <div className="mt-12">
          <div className="rounded-lg overflow-hidden">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.726906662774!2d-9.141099!3d38.7223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDQzJzIwLjMiTiA5wrAwOCcyNy45Ilc!5e0!3m2!1spt-PT!2spt!4v1620123456789!5m2!1spt-PT!2spt`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Localização Barbearia Upscale"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
