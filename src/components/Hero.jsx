import React from 'react';
import { ShieldCheck, ArrowRight, TrendingUp, TrendingDown, Leaf } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 hero-gradient overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-white/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-white/20 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-bold tracking-wide uppercase mb-6 text-green-300">
              <ShieldCheck size={14} className="text-green-400" />
              <span>Blockchain Vérifiée</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-display font-extrabold leading-[1.1] mb-6">
              COOPLEDGER: La Révolution Transparente pour Votre Coopérative
            </h1>
            
            <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-lg">
              Sécurisation des chaînes d'approvisionnement agricoles au Togo grâce à la technologie immuable de la blockchain. Donner aux agriculteurs une transparence financière absolue et un accès au marché mondial.
            </p>
            
            <button className="bg-accent hover:bg-accent-dark text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-xl hover:shadow-accent/30 flex items-center justify-center gap-2 uppercase tracking-wide text-sm group">
              Découvrez la transparence 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Content - Hero Image with Overlay Card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
              <img 
                src="/assets/hero-farmer.png" 
                alt="Agriculteur CoopLedger" 
                className="w-full h-auto aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              
              {/* Dashboard Overlay Card */}
              <div className="absolute bottom-6 right-6 left-6 md:left-auto md:w-80 bg-white rounded-xl shadow-2xl p-5 border border-slate-100 animate-fade-in-up">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Solde Global</p>
                    <h2 className="text-2xl font-bold text-slate-800">4,250,000 <span className="text-sm font-medium text-slate-500">XOF</span></h2>
                  </div>
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                    <TrendingUp size={18} />
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b pb-2">Dernières Transactions</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <TrendingUp size={14} />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">Vente Soja</span>
                    </div>
                    <span className="text-xs font-bold text-green-600">+850,000</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                        <TrendingDown size={14} />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">Achat Engrais</span>
                    </div>
                    <span className="text-xs font-bold text-red-600">-120,000</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <Leaf size={14} />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">Prime Vente Bio</span>
                    </div>
                    <span className="text-xs font-bold text-green-600">+45,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
