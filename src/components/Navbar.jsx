import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <div className="text-primary font-display font-extrabold text-2xl tracking-tighter">
              COOPLEDGER
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a>
              <a href="#security" className="hover:text-primary transition-colors">Sécurité</a>
              <a href="#dashboard" className="hover:text-primary transition-colors">Tableau de Bord</a>
              <a href="#about" className="hover:text-primary transition-colors">À Propos</a>
            </div>
          </div>
          <div className="flex items-center">
            <button className="bg-primary-dark text-white px-6 py-2 rounded-md font-bold text-sm hover:bg-primary transition-all shadow-md">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
