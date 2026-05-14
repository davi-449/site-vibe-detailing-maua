import React from 'react';
import { Car, ChevronUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Car className="text-luxury-gold h-8 w-8" />
          <span className="text-2xl font-display font-black tracking-tighter text-white">
            VIBE<span className="text-luxury-gold">DETAILING</span>
          </span>
        </div>

        <div className="text-center md:text-right">
          <p className="text-gray-500 text-sm">
            © 2026 Vibe Detailing Mauá. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-widest">
            Desenvolvido por Agência B2B David
          </p>
        </div>

        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 bg-luxury-gold/10 text-luxury-gold rounded-full hover:bg-luxury-gold hover:text-black transition-all"
        >
          <ChevronUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
