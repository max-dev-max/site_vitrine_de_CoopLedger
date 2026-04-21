import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="col-span-1">
            <div className="text-primary font-display font-extrabold text-2xl tracking-tighter mb-6">
              COOPLEDGER
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              © 2024 COOPLEDGER. Autonomiser l'agriculture togolaise via la Blockchain.
            </p>
          </div>

          {/* Juridique */}
          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Juridique</h5>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Conditions d'utilisation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Conformité réglementaire</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Contact</h5>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Support Technique</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Telegram</a></li>
            </ul>
          </div>

          {/* Partenaires */}
          <div>
            <h5 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Partenaires</h5>
            <ul className="space-y-4 text-sm font-medium text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Ministère de l'Agriculture du Togo</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Partenaire BOAD</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Alliance Fintech Africaine</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-50 text-center">
          <p className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.3em]">
            Agriculture de Précision • Confiance Immuable • Liberté Financière
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
