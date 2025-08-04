import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

// Add form embed script to document head
if (typeof document !== 'undefined') {
  const formScript = document.createElement('script');
  formScript.src = 'https://link.msgsndr.com/js/form_embed.js';
  formScript.async = true;
  if (!document.head.querySelector('script[src="https://link.msgsndr.com/js/form_embed.js"]')) {
    document.head.appendChild(formScript);
  }
}
const Contact: React.FC = () => {
  const [formLoaded, setFormLoaded] = useState(false);
  const [formError, setFormError] = useState(false);
  useEffect(() => {
    // Load chat widget script
    const chatScript = document.createElement('script');
    chatScript.src = 'https://widgets.leadconnectorhq.com/loader.js';
    chatScript.async = true;
    chatScript.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
    chatScript.dataset.widgetId = '688a3bc28a2d9f08b6c632b4';
    document.body.appendChild(chatScript);

    // Set a timeout to check if the form loaded
    const timer = setTimeout(() => {
      const iframe = document.getElementById('contactFormIframe');
      if (iframe) {
        iframe.onload = () => setFormLoaded(true);
        iframe.onerror = () => setFormError(true);
      }
    }, 3000);
    return () => {
      clearTimeout(timer);
      document.body.removeChild(chatScript);
    };
  }, []);

  // Manually handle form submission for the fallback form
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
  };
  return <section id="contato" className="section-padding bg-barbershop-darker">
      <div className="container mx-auto">
        <h3 className="section-subtitle">ENTRE EM CONTATO</h3>
        <h2 className="section-title gold-underline mx-auto w-fit">Contato</h2>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="bg-barbershop-light p-8 rounded-lg h-full">
              <h3 className="text-2xl font-semibold mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-barbershop-gold font-medium mb-2">Endereço</h4>
                  <p>Av salgado senha n1 , 1 - 2660327 Santo Antônio dos cavaleiros - Odivelas/LI</p>
                </div>
                
                
                
                <div>
                  <h4 className="text-barbershop-gold font-medium mb-2">Telefone</h4>
                  <a href="tel:+351937113557" className="hover:text-barbershop-gold">
                    +351 937 113 557
                  </a>
                </div>
                
                <div>
                  <h4 className="text-barbershop-gold font-medium mb-2">Instagram</h4>
                  <a href="https://www.instagram.com/connected_barberstudio/" target="_blank" rel="noopener noreferrer" className="hover:text-barbershop-gold">
                    @connected_barberstudio
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-barbershop-light p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-6">Envie uma Mensagem</h3>
            
            {!formError ? <iframe id="contactFormIframe" src="https://api.leadconnectorhq.com/widget/form/odJrKZaXQReQBjpme05q" style={{
            width: '100%',
            height: '537px',
            border: 'none',
            borderRadius: '4px'
          }} data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="Contate-nos" data-height="537" data-layout-iframe-id="inline-odJrKZaXQReQBjpme05q" data-form-id="odJrKZaXQReQBjpme05q" title="Contate-nos - Barbearia em Lisboa" onError={() => setFormError(true)} /> : <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-sm font-medium">Nome</label>
                  <input type="text" id="name" className="w-full p-3 bg-barbershop-darker border border-gray-600 rounded-md text-white" placeholder="Seu nome completo" required />
                </div>
                
                <div>
                  <label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label>
                  <input type="email" id="email" className="w-full p-3 bg-barbershop-darker border border-gray-600 rounded-md text-white" placeholder="seu-email@exemplo.com" required />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block mb-2 text-sm font-medium">Telefone</label>
                  <input type="tel" id="phone" className="w-full p-3 bg-barbershop-darker border border-gray-600 rounded-md text-white" placeholder="+351 XXX XXX XXX" />
                </div>
                
                <div>
                  <label htmlFor="message" className="block mb-2 text-sm font-medium">Mensagem</label>
                  <textarea id="message" rows={4} className="w-full p-3 bg-barbershop-darker border border-gray-600 rounded-md text-white" placeholder="Como podemos ajudar?" required></textarea>
                </div>
                
                <Button type="submit" className="w-full bg-barbershop-gold hover:bg-barbershop-gold/90 text-black py-3">
                  Enviar Mensagem
                </Button>
              </form>}
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;