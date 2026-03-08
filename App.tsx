
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Footer from './components/Footer';
import DataScience from './components/DataScience';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { AppProvider, useApp } from './context/AppContext';
import { MessageCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user } = useApp();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOpenCheckout = () => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-amber-500 selection:text-white">
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAuth={() => setIsAuthOpen(true)} 
      />
      
      <main>
        <Hero />
        
        {/* Reservation Quick CTA */}
        <div className="bg-stone-900 py-10">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
            <h3 className="text-white text-xl font-serif italic mb-4 md:mb-0">
              Planejando uma subida Vinicios ao Anhangava Trembolonis? Reserve seu pós-trilha conosco.
            </h3>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-3 font-bold uppercase tracking-widest transition-all rounded-xl"
            >
              Fazer Pedido
            </button>
          </div>
        </div>

        <Menu />
        
        <DataScience />

        <About />

        {/* Location Section */}
        <section id="location" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/2">
                  <h3 className="text-stone-400 text-xs font-bold uppercase tracking-[0.4em] mb-2">Onde Estamos</h3>
                  <h4 className="text-4xl font-bold text-stone-900 mb-6">No Caminho da Serra</h4>
                  <p className="text-stone-600 mb-8 leading-relaxed">
                    Estamos localizados estrategicamente em Quatro Barras, facilitando o acesso para quem vem de Curitiba ou para os aventureiros que retornam da Estrada da Graciosa ou do Caminho do Itupava.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600 rounded-xl">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      </div>
                      <div>
                        <h5 className="font-bold">Endereço</h5>
                        <p className="text-stone-500 text-sm">Av. Dom Pedro II, 1234, Quatro Barras - PR</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/2 h-[400px] bg-stone-100 relative group overflow-hidden rounded-3xl">
                  <img 
                    src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=800&auto=format&fit=crop" 
                    alt="Região de Quatro Barras" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-stone-900/20 group-hover:bg-transparent transition-all"></div>
                </div>
             </div>
          </div>
        </section>

        <AdminDashboard />
      </main>
      
      <Footer />

      {/* Modals */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={handleOpenCheckout}
      />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/554142437777"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-600 hover:scale-110 transition-all group"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-white text-stone-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Fale Conosco
        </span>
      </a>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
