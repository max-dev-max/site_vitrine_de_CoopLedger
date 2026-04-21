import React from 'react';
import { UserPlus, Smartphone, Repeat, CreditCard } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: 'Inscription',
      desc: 'Le fermier rejoint la coopérative via un simple SMS ou smartphone.',
      icon: <UserPlus size={24} className="text-primary" />
    },
    {
      id: 2,
      title: 'Numérisation',
      desc: 'Les récoltes sont pesées et enregistrées numériquement.',
      icon: <Smartphone size={24} className="text-accent" />
    },
    {
      id: 3,
      title: 'Transaction',
      desc: 'La vente est conclue et inscrite sur la blockchain immuable.',
      icon: <Repeat size={24} className="text-green-600" />
    },
    {
      id: 4,
      title: 'Paiement',
      desc: 'Fonds transférés instantanément sur le portefeuille mobile.',
      icon: <CreditCard size={24} className="text-blue-600" />
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-accent font-bold text-xs uppercase tracking-[0.2em] mb-4">Processus Simplifié</h3>
          <h2 className="text-4xl font-display font-extrabold text-slate-900">Comment ça marche</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="text-center group">
              <div className="relative inline-flex items-center justify-center w-20 h-20 bg-slate-50 rounded-full mb-6 group-hover:bg-primary/5 transition-colors">
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-400">
                  {step.id}
                </div>
                {step.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3">{step.id}. {step.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
