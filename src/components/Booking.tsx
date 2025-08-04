import React, { useEffect } from 'react';
const Booking: React.FC = () => {
  useEffect(() => {
    // Load booking widget script
    const script = document.createElement('script');
    script.src = 'https://link.msgsndr.com/js/form_embed.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  return <section id="agendamento" className="section-padding bg-barbershop-dark">
      <div className="container mx-auto">
        <h3 className="section-subtitle">RESERVE SEU HORÁRIO</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Agendamento</h2>
        
        <div className="mt-10 max-w-4xl mx-auto">
          <iframe src="https://api.leadconnectorhq.com/widget/group/yiY0Y8jYsV0YhS4HbY8w" style={{
          width: '100%',
          border: 'none',
          overflow: 'hidden',
          minHeight: '600px'
        }} scrolling="no" id="yiY0Y8jYsV0YhS4HbY8w_1753889543237" title="Agendamento barbearia Lisboa - Connected Barber Studio" />
        </div>
      </div>
    </section>;
};
export default Booking;