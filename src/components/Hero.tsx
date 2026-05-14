import React from 'react';
import { ShieldCheck, Zap, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1603584173870-7f3948705391?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-transparent via-luxury-black/50 to-luxury-black"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="flex justify-center gap-4 mb-6">
          <div className="flex items-center gap-1 text-luxury-gold text-sm font-bold uppercase tracking-widest bg-luxury-gold/10 px-3 py-1 rounded-full border border-luxury-gold/30">
            <ShieldCheck size={16} /> Vitrificação
          </div>
          <div className="flex items-center gap-1 text-luxury-gold text-sm font-bold uppercase tracking-widest bg-luxury-gold/10 px-3 py-1 rounded-full border border-luxury-gold/30">
            <Zap size={16} /> PPF
          </div>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight tracking-tighter">
          PROTEÇÃO DE <br />
          <span className="gold-text">ALTO PADRÃO</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Especialistas em estética automotiva de luxo em Mauá. Transformamos seu veículo com as melhores tecnologias do mercado mundial.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a href="https://wa.me/5511988887777" target="_blank" className="btn-gold w-full md:w-auto">
            AGENDAR VIA WHATSAPP
          </a>
          <a href="#services" className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all font-bold w-full md:w-auto">
            VER SERVIÇOS
          </a>
        </div>

        <div className="mt-12 flex justify-center items-center gap-8 text-white/60">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-luxury-gold">100%</span>
            <span className="text-xs uppercase tracking-tighter">Qualidade</span>
          </div>
          <div className="w-[1px] h-8 bg-white/20"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-luxury-gold">500+</span>
            <span className="text-xs uppercase tracking-tighter">Carros Entregues</span>
          </div>
          <div className="w-[1px] h-8 bg-white/20"></div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-luxury-gold">5.0</span>
            <div className="flex gap-1">
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
              <Star size={10} className="fill-luxury-gold text-luxury-gold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
