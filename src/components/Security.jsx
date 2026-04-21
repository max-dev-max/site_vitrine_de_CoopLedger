import React from 'react';
import { Shield, ShieldAlert, CheckCircle2, Search } from 'lucide-react';

const Security = () => {
  const transactions = [
    { id: 'TX-892A...4F1B', client: 'Coopérative Espoir • Soja', amount: '2 450,00 XOF', status: 'VÉRIFIÉ' },
    { id: 'TX-331C...0E2B', client: 'Achat Intrants • Engrais', amount: '-450,00 XOF', status: 'EN COURS' },
    { id: 'TX-778B...2A9C', client: 'Coop AgriTogo • Maïs', amount: '1 250,00 XOF', status: 'VÉRIFIÉ' },
    { id: 'TX-114D...7C5A', client: 'Distribution • Noix de Cajou', amount: '1 200,00 XOF', status: 'EN ATTENTE' },
    { id: 'TX-902D...8E3F', client: 'Coopérative Union • Cacao', amount: '3 100,00 XOF', status: 'VÉRIFIÉ' },
  ];

  return (
    <section id="security" className="py-24 bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contenu Gauche */}
          <div>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="bg-blue-100 text-blue-700 text-[10px] font-extrabold px-3 py-1 rounded-full border border-blue-200 uppercase tracking-wider flex items-center gap-1">
                <Shield size={12} /> Niveau Institutionnel
              </span>
              <span className="bg-green-100 text-green-700 text-[10px] font-extrabold px-3 py-1 rounded-full border border-green-200 uppercase tracking-wider flex items-center gap-1">
                <CheckCircle2 size={12} /> Certifié ISO 27001
              </span>
            </div>

            <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-6 leading-tight">
              Architecture de Sécurité sans Compromis
            </h2>
            
            <p className="text-slate-500 text-lg mb-10 leading-relaxed">
              En utilisant la technologie du registre distribué, COOPLEDGER élimine les points de défaillance uniques. Notre structure de données est conçue pour être « vérifiée » et « stable », garantissant la confiance tant pour les petits exploitants que pour les partenaires institutionnels.
            </p>

            <ul className="space-y-4">
              {[
                'Chiffrement cryptographique de bout en bout',
                'Audit automatisé des contrats intelligents',
                'Contrôle d\'accès basé sur les rôles (RBAC)'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-semibold group cursor-pointer">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <CheckCircle2 size={14} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contenu Droit - Carte du Flux de Registre */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden card-shadow">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Flux du Registre en Direct</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Synchronisé</span>
                </div>
              </div>

              <div className="p-2">
                {transactions.map((tx, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors border-b border-slate-50 last:border-0">
                    <div>
                      <h5 className="text-[11px] font-mono font-bold text-slate-800 mb-1">{tx.id}</h5>
                      <p className="text-[10px] font-medium text-slate-400 uppercase">{tx.client}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-800 mb-1">{tx.amount}</p>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded border uppercase tracking-wider ${
                        tx.status === 'VÉRIFIÉ' ? 'bg-green-50 text-green-600 border-green-100' : 
                        tx.status === 'EN COURS' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                        'bg-orange-50 text-orange-600 border-orange-100'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Icône de Recherche Décorative */}
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-2xl rotate-12 transition-transform hover:rotate-0 cursor-pointer">
              <Search size={28} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
