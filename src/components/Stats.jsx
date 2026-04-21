import React from 'react';

const Stats = () => {
  const stats = [
    { label: 'Agriculteurs actifs', value: '+10k' },
    { label: 'Transparence', value: '99.9%' },
    { label: 'Transactions', value: '1.2M+' },
    { label: 'Coopératives', value: '50+' },
  ];

  return (
    <section className="bg-white py-12 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-display font-extrabold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
