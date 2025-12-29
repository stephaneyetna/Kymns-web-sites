import React from 'react';
import { useTranslation } from 'react-i18next';
import { Target, Wrench, Lock, TrendingUp } from 'lucide-react';

const Why = () => {
  const { t } = useTranslation();

  const reasons = [
    { icon: Target, key: 'pragmatic' },
    { icon: Wrench, key: 'custom' },
    { icon: Lock, key: 'security' },
    { icon: TrendingUp, key: 'vision' }
  ];

  return (
    <section id="why" className="relative bg-black py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            {t('why.title')}
          </h2>
          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            {t('why.subtitle')}
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.key}
                className="group bg-black/40 border border-white/25 p-8 transition-all duration-400 hover:border-brand-primary hover:shadow-lg hover:shadow-brand-primary/10"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 border border-white/25 group-hover:border-brand-primary transition-colors duration-400">
                    <Icon size={32} className="text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {t(`why.${reason.key}.title`)}
                  </h3>
                  <p className="text-base text-white/80 leading-relaxed">
                    {t(`why.${reason.key}.desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Team Image */}
        <div className="mt-20 relative h-96 overflow-hidden border border-white/25">
          <img
            src="https://images.unsplash.com/photo-1758691737387-a89bb8adf768?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVjaCUyMHByb2Zlc3Npb25hbHN8ZW58MHx8fHwxNzY3MDUxMjU0fDA&ixlib=rb-4.1.0&q=85"
            alt="KymnsCorp Team"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default Why;
