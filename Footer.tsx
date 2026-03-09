
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="text-3xl font-bold tracking-tighter text-amber-500">
              X <span className="font-serif italic font-normal">dev</span>
            </span>
            <p className="mt-6 text-stone-500 text-sm leading-relaxed">
              Alta gastronomia artesanal no coração de Quatro Barras. O sabor da serra em cada mordida.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Localização</h4>
            <p className="text-stone-400 text-sm mb-2">Av. Dom Pedro II, 1234</p>
            <p className="text-stone-400 text-sm mb-2">Centro - Quatro Barras, PR</p>
            <p className="text-stone-400 text-sm">CEP: 83420-000</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Horários</h4>
            <p className="text-stone-400 text-sm mb-2">Ter - Sex: 18h às 23h</p>
            <p className="text-stone-400 text-sm mb-2">Sáb: 12h às 23h</p>
            <p className="text-stone-400 text-sm">Dom: 12h às 22h</p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <p className="text-stone-400 text-sm mb-2">(41) 98765-4321</p>
            <p className="text-stone-400 text-sm mb-6">contato@xdevburger.com.br</p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-stone-900 flex items-center justify-center hover:bg-amber-600 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-4.787 2.603-4.787 4.787.058 1.281.072 1.688.072 4.947s-.014 3.667-.072 4.947c-.2 4.358-2.603 4.787-4.787 4.787-1.281-.058-1.688-.072-4.947-.072s-3.667.014-4.947.072c-4.358-.2-4.787-2.603-4.787-4.787-.058-1.281-.072-1.688-.072-4.947s.014-3.667.072-4.947c.2-4.358 2.603-4.787 4.787-4.787 1.281.058 1.688.072 4.947.072zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16.5a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-stone-900 flex items-center justify-center hover:bg-amber-600 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.778h-2.955v-3.429h2.955v-2.532c0-2.93 1.789-4.524 4.402-4.524 1.251 0 2.327.093 2.64.135v3.061h-1.812c-1.422 0-1.697.676-1.697 1.667v2.193h3.389l-.441 3.429h-2.948v8.778h6.128c.731 0 1.325-.593 1.325-1.324v-21.351c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-stone-900 text-center">
          <p className="text-stone-600 text-xs">
            © 2024 X dev Gastronomia. Todos os direitos reservados. Inspirado na excelência Madero.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
