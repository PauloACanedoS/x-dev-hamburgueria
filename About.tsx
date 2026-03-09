
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-wood overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop" 
                alt="Nosso Restaurante" 
                className="w-full h-[500px] object-cover rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -right-8 bg-amber-600 p-10 hidden sm:block">
                <p className="text-white text-3xl font-serif italic">Desde 2024</p>
              </div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 text-white">
            <h2 className="text-amber-500 text-xs font-bold uppercase tracking-[0.4em] mb-4">A Nossa História</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">X dev Quatro Barras: O Encontro da Serra com o Gourmet</h3>
            <p className="text-stone-400 leading-relaxed mb-6">
              Nascido da paixão por tecnologia e gastronomia, o X dev foi fundado por desenvolvedores que acreditam que um hambúrguer perfeito é como um código bem escrito: limpo, eficiente e apaixonante.
            </p>
            <p className="text-stone-400 leading-relaxed mb-8">
              Escolhemos Quatro Barras pela pureza do ar e pela força do Morro do Anhangava. Nossa missão é proporcionar aos moradores e aventureiros que visitam nossa região uma experiência gastronômica de nível mundial, inspirada nos grandes mestres, mas com a alma paranaense.
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-t border-stone-800">
              <div>
                <span className="block text-3xl font-bold text-amber-500 mb-1">100%</span>
                <span className="text-xs uppercase tracking-widest font-bold">Carne Certificada pelo mestre Viny </span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-amber-500 mb-1">Local</span>
                <span className="text-xs uppercase tracking-widest font-bold">Ingredientes Locais de Trembolona</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
