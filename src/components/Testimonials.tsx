import React from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ricardo Silva',
    role: 'BMW M3',
    text: 'A vitrificação ficou impecável. O brilho da pintura está surreal e a facilidade de lavar o carro agora é outro nível. Recomendo demais!',
  },
  {
    name: 'Amanda Oliveira',
    role: 'Porsche Taycan',
    text: 'Fiz a proteção PPF frontal e a higienização interna. Trabalho profissional, pontual e com um cuidado absurdo em cada detalhe.',
  },
  {
    name: 'Marcos Santos',
    role: 'Audi RS6',
    text: 'Melhor estética automotiva de Mauá sem dúvidas. O atendimento do pessoal é diferenciado e o resultado final superou todas as expectativas.',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 px-6 bg-luxury-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">O que dizem <span className="gold-text">nossos clientes</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div key={index} className="p-8 rounded-2xl bg-luxury-black border border-white/5 relative">
              <Quote className="absolute top-6 right-8 text-luxury-gold/20 w-12 h-12" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-lg">{t.name}</h4>
                <p className="text-luxury-gold text-sm font-semibold">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
