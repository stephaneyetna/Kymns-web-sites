import React from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, Heart, Cog, Shield } from 'lucide-react';

const Poles = () => {
  const { t } = useTranslation();

  const poles = [
    {
      icon: Brain,
      key: 'dataAI',
      color: '#00FFD1'
    },
    {
      icon: Heart,
      key: 'pharma',
      color: '#00FFD1'
    },
    {
      icon: Cog,
      key: 'automation',
      color: '#00FFD1'
    },
    {
      icon: Shield,
      key: 'finance',
      color: '#00FFD1'
    }
  ];

  return (
    <section id="poles" className="relative bg-black py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            {t('poles.title')}
          </h2>
          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            {t('poles.subtitle')}
          </p>
        </div>

        {/* Poles Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {poles.map((pole) => {
            const Icon = pole.icon;
            return (
              <div
                key={pole.key}
                className="group relative bg-black/40 border border-white/25 p-8 transition-all duration-400 hover:border-brand-primary hover:shadow-lg hover:shadow-brand-primary/20 hover:-translate-y-1"
              >
                {/* Icon */}
                <div 
                  className="inline-flex p-4 mb-6 border border-white/25 group-hover:border-brand-primary transition-colors duration-400"
                  style={{ borderRadius: '0px' }}
                >
                  <Icon size={32} style={{ color: pole.color }} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-semibold text-white mb-4">
                  {t(`poles.${pole.key}.title`)}
                </h3>
                <p className="text-lg text-white/85 leading-relaxed">
                  {t(`poles.${pole.key}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Poles;
