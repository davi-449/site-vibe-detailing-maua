import React from 'react';
import { Shield, Sparkles, Droplets, Gem } from 'lucide-react';

const services = [
  {
    title: 'Vitrificação Cerâmica',
    description: 'Proteção extrema para a pintura, repelindo água e sujeira enquanto intensifica o brilho original por anos.',
    icon: <Shield className="w-12 h-12 text-luxury-gold" />,
    image: 'https://images.unsplash.com/photo-1599256621730-535171e28e50?q=80&w=2071&auto=format&fit=crop'
  },
  {
    title: 'PPF (Paint Protection Film)',
    description: 'A barreira definitiva contra riscos, pedras de estrada e agressões externas. Filme transparente de alta resistência.',
    icon: <Gem className="w-12 h-12 text-luxury-gold" />,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Correção de Pintura',
    description: 'Remoção técnica de swirls, riscos e imperfeições, devolvendo o aspecto de carro zero ao seu veículo.',
    icon: <Sparkles className="w-12 h-12 text-luxury-gold" />,
    image: 'https://images.unsplash.com/photo-1552933529-e359b2477262?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Higienização Interna',
    description: 'Tratamento completo da cabine, com limpeza profunda de estofados, painéis e aplicação de proteção UV.',
    icon: <Droplets className="w-12 h-12 text-luxury-gold" />,
    image: 'https://images.unsplash.com/photo-1556815350-985473708a47?q=80&w=2070&auto=format&fit=crop'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-luxury-dark px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Nossos <span className="gold-text">Serviços Premium</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Utilizamos apenas produtos de elite e técnicas avançadas para garantir resultados impecáveis.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl bg-luxury-black border border-white/5 hover:border-luxury-gold/50 transition-all duration-500">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
              </div>
              <div className="p-8">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                <a href={`https://wa.me/5511988887777?text=Olá, gostaria de saber mais sobre ${service.title}`} target="_blank" className="text-luxury-gold font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Consultar Valor <span className="text-xl">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
