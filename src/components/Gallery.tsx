import React from 'react';

const images = [
  'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?q=80&w=2071&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=2025&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1562141989-c5c79ac8f576?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494905998402-395d579af36f?q=80&w=2070&auto=format&fit=crop',
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 px-6 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Resultados <span className="gold-text">Exclusivos</span></h2>
          <p className="text-gray-400">Confira a transformação de alguns dos projetos entregues pela Vibe Detailing.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg group">
              <img 
                src={img} 
                alt={`Trabalho ${index + 1}`} 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125"
              />
              <div className="absolute inset-0 bg-luxury-gold/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-black/80 px-4 py-2 text-luxury-gold font-bold rounded-full text-sm">VER DETALHES</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-white/60 mb-6 italic">Acompanhe nossas atualizações diárias no Instagram</p>
          <a href="#" className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 font-bold hover:scale-105 transition-transform">
            SIGA @VIBEDETAILINGMAUA
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
