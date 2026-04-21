import React from 'react';
import { Link, RefreshCw, Lock, Check } from 'lucide-react';

const Features = () => {
  const cards = [
    {
      title: 'Transparence Blockchain',
      desc: 'Chaque transaction, de l\'achat de semences à la vente de la récolte, est enregistrée sur un registre immuable. Zéro écart, confiance absolue.',
      icon: <Link className="text-primary" size={24} />,
      list: ['Garantie immuable', 'Traçabilité complète']
    },
    {
      title: 'Intégration Financière',
      desc: 'Connectez en toute transparence les fonds des coopératives avec les API bancaires locales. Paiements automatisés et vérification du solde en temps réel.',
      icon: <RefreshCw className="text-accent" size={24} />,
      list: ['Retraits instantanés', 'Frais minimaux (<1%)']
    },
    {
      title: 'Vote Sécurisé',
      desc: 'Donnez aux membres une gouvernance cryptographiquement sécurisée. Prenez des décisions collectives sur les prix et les investissements sans fraude.',
      icon: <Lock className="text-slate-700" size={24} />,
      list: ['1 Membre = 1 Voix', 'Résultats vérifiables']
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-accent font-bold text-xs uppercase tracking-[0.2em] mb-4">Infrastructure Fondamentale</h3>
          <h2 className="text-4xl font-display font-extrabold text-slate-900">Conçu pour l'Intégrité Agricole</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {card.desc}
              </p>
              <ul className="space-y-3">
                {card.list.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <Check size={14} className="text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
