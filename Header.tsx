
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { useApp } from '../context/AppContext';
import { ShoppingBag, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, cart, logout } = useApp();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-stone-900/95 backdrop-blur-md py-2 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <span className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-amber-500' : 'text-white'}`}>
                X <span className="font-serif italic font-normal">dev</span>
              </span>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-semibold uppercase tracking-widest transition-colors hover:text-amber-500 ${isScrolled ? 'text-gray-300' : 'text-white'}`}
                >
                  {item.label}
                </a>
              ))}
              
              <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                <button 
                  onClick={onOpenCart}
                  className="relative p-2 text-white hover:text-amber-500 transition-colors"
                >
                  <ShoppingBag size={22} />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-stone-900">
                      {cartItemsCount}
                    </span>
                  )}
                </button>

                {user ? (
                  <div className="flex items-center gap-4">
                    {user.role === 'admin' && (
                      <a href="#admin-status" className="p-2 text-white hover:text-amber-500 transition-colors">
                        <LayoutDashboard size={22} />
                      </a>
                    )}
                    <button 
                      onClick={logout}
                      className="flex items-center gap-2 text-white hover:text-amber-500 transition-colors"
                    >
                      <LogOut size={20} />
                      <span className="text-xs font-bold uppercase tracking-widest hidden lg:inline">Sair</span>
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={onOpenAuth}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2"
                  >
                    <UserIcon size={16} />
                    Entrar
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-white"
            >
              <ShoppingBag size={22} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-stone-900 border-t border-stone-800 animate-in fade-in slide-in-from-top">
          <div className="px-4 pt-2 pb-6 space-y-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-2 text-base font-medium text-gray-300 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {!user && (
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full bg-amber-600 text-white py-3 rounded-xl font-bold uppercase tracking-widest"
              >
                Entrar / Cadastrar
              </button>
            )}
            {user && (
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="w-full bg-stone-800 text-white py-3 rounded-xl font-bold uppercase tracking-widest"
              >
                Sair
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
