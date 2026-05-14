import React from 'react';
import { MapPin, Phone, Instagram, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8 uppercase tracking-tighter">
              PRONTO PARA <span className="gold-text">ELEVARMOS O NÍVEL</span> DO SEU CARRO?
            </h2>
            <p className="text-gray-400 mb-12 text-lg">
              Entre em contato agora e solicite um orçamento personalizado para o seu veículo. Atendimento exclusivo em Mauá-SP.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-lg text-luxury-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Localização</h4>
                  <p className="text-gray-400">Av. João Ramalho, 1234 - Mauá, SP</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-lg text-luxury-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">WhatsApp</h4>
                  <p className="text-gray-400">(11) 98888-7777</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-luxury-gold/10 rounded-lg text-luxury-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Horário</h4>
                  <p className="text-gray-400">Seg - Sex: 08h às 18h | Sáb: 08h às 13h</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-luxury-gold/20 hover:text-luxury-gold transition-all">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/5511988887777" className="p-3 bg-white/5 rounded-full hover:bg-green-500/20 hover:text-green-500 transition-all">
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          <div className="bg-luxury-dark p-8 rounded-3xl border border-white/5 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Envie uma mensagem</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Nome</label>
                  <input type="text" className="w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-3 focus:border-luxury-gold outline-none transition-all" placeholder="Seu nome completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Telefone</label>
                  <input type="text" className="w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-3 focus:border-luxury-gold outline-none transition-all" placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Modelo do Carro</label>
                <input type="text" className="w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-3 focus:border-luxury-gold outline-none transition-all" placeholder="Ex: Porsche 911" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-gray-500">Serviço de Interesse</label>
                <select className="w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-3 focus:border-luxury-gold outline-none transition-all appearance-none">
                  <option>Vitrificação</option>
                  <option>PPF</option>
                  <option>Polimento</option>
                  <option>Higienização</option>
                </select>
              </div>
              <button className="btn-gold w-full flex items-center justify-center gap-2">
                ENVIAR SOLICITAÇÃO <MessageCircle size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
