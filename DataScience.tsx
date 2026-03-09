
import React, { useEffect, useState } from 'react';
import { getMarketAnalysis } from '../services/geminiService';

const DataScience: React.FC = () => {
  const [analysis, setAnalysis] = useState("Carregando análise preditiva...");
  
  useEffect(() => {
    getMarketAnalysis().then(setAnalysis);
  }, []);

  return (
    <section id="data" className="py-24 bg-stone-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-amber-500 text-xs font-bold uppercase tracking-[0.4em] mb-2">Data Science & Insights</h2>
            <h3 className="text-4xl md:text-5xl font-bold">X dev Stats Hub</h3>
          </div>
          <div className="text-stone-500 text-sm font-mono uppercase">
            Updated: {new Date().toLocaleDateString('pt-BR')} | Region: RMC
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Sales Metrics */}
          <div className="lg:col-span-2 bg-stone-950 p-8 rounded-sm border border-stone-800 shadow-2xl">
            <h4 className="text-xl font-bold mb-8 flex items-center">
              <span className="w-2 h-2 bg-amber-500 rounded-full mr-3"></span>
              Estimativa de Vendas Anuais (RMC)
            </h4>
            
            <div className="h-64 flex items-end justify-between gap-2">
              {[45, 52, 48, 61, 75, 82, 95, 88, 110, 105, 125, 140].map((val, i) => (
                <div key={i} className="flex-1 group relative">
                  <div 
                    className="bg-amber-600/20 group-hover:bg-amber-500 transition-all duration-300 w-full rounded-t-sm" 
                    style={{ height: `${val}%` }}
                  ></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-stone-800 text-[10px] px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    {val}k
                  </div>
                  <div className="mt-4 text-[10px] text-stone-600 text-center font-mono">
                    M{i+1}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Stats */}
          <div className="space-y-8">
            <div className="bg-stone-950 p-8 rounded-sm border border-stone-800">
              <h5 className="text-stone-500 text-xs font-bold uppercase mb-2">Total de Hamburgueres Vendidos</h5>
              <p className="text-4xl font-bold text-amber-500 tabular-nums">128.432</p>
              <span className="text-green-500 text-xs font-bold font-mono">+12.4% vs LY</span>
            </div>
            
            <div className="bg-stone-950 p-8 rounded-sm border border-stone-800">
              <h5 className="text-stone-500 text-xs font-bold uppercase mb-6">Top Sabores (Preference)</h5>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Cheeseburger</span>
                    <span>42%</span>
                  </div>
                  <div className="w-full bg-stone-800 h-1.5">
                    <div className="bg-amber-500 h-full w-[42%]"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Anhangava</span>
                    <span>35%</span>
                  </div>
                  <div className="w-full bg-stone-800 h-1.5">
                    <div className="bg-amber-500 h-full w-[35%]"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Cordeiro</span>
                    <span>23%</span>
                  </div>
                  <div className="w-full bg-stone-800 h-1.5">
                    <div className="bg-amber-500 h-full w-[23%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insight Bar */}
        <div className="bg-stone-950 p-8 border-l-4 border-amber-500">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0 bg-stone-900 w-16 h-16 rounded-full flex items-center justify-center text-amber-500 animate-pulse">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 className="text-amber-500 text-sm font-bold uppercase mb-2 tracking-widest">IA Market Analysis Insight:</h4>
              <p className="text-stone-300 italic text-lg leading-relaxed">
                "{analysis}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataScience;
