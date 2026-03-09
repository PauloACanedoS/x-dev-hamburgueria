
import React, { useEffect, useState } from 'react';
import { getAIPromotion } from '../services/geminiService';

const Hero: React.FC = () => {
  const [aiText, setAiText] = useState("O melhor hambúrguer do mundo, agora em Quatro Barras.");

  useEffect(() => {
    const fetchPromo = async () => {
      const text = await getAIPromotion("Quatro Barras");
      setAiText(text);
    };
    fetchPromo();
  }, []);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550317138-10000687ad32?q=80&w=2000&auto=format&fit=crop" 
          alt="Gourmet Burger" 
          className="w-full h-full object-cover brightness-[0.4]"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h2 className="text-amber-500 text-sm md:text-lg font-bold uppercase tracking-[0.3em] mb-4 animate-in fade-in slide-in-from-bottom duration-700">
          Bem-vindo ao X dev
        </h2>
        <h1 className="text-4xl md:text-7xl text-white font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
          A Essência do Sabor <br /> em Quatro Barras
        </h1>
        <p className="text-stone-300 text-lg md:text-xl font-light italic mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
          "{aiText}"
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
          <a href="#menu" className="w-full sm:w-auto px-10 py-4 bg-white text-stone-900 font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all rounded-sm">
            Ver Cardápio
          </a>
          <a href="#location" className="w-full sm:w-auto px-10 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-all rounded-sm">
            Localização
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white opacity-50">
        <span className="text-[10px] uppercase tracking-widest mb-2 font-bold">Descubra</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
