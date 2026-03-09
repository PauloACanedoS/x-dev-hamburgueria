
import React from 'react';
import { PRODUCTS } from '../constants';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Plus } from 'lucide-react';

const Menu: React.FC = () => {
  const { addToCart } = useApp();

  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-stone-400 text-xs font-bold uppercase tracking-[0.4em] mb-2">Nosso Selecionado</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-stone-900">Cardápio Artesanal</h3>
          <div className="w-20 h-1 bg-amber-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 rounded-2xl border border-stone-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-stone-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                  R$ {product.price.toFixed(2)}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-bold text-stone-900 group-hover:text-amber-600 transition-colors">
                    {product.name}
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-stone-100 px-2 py-1 rounded text-stone-500">
                    {product.category}
                  </span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-8 h-12 overflow-hidden line-clamp-2">
                  {product.description}
                </p>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-amber-600 transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <Plus size={16} className="group-hover/btn:rotate-90 transition-transform" />
                  Adicionar ao Pedido
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-stone-500 italic mb-8">
            Utilizamos apenas ingredientes locais e carne certificada de pasto.
          </p>
          <button className="px-12 py-4 bg-white border-2 border-stone-900 text-stone-900 font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-all rounded-xl">
            Baixar Cardápio Completo (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
