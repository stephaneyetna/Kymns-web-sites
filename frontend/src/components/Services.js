import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';

const Services = () => {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true });

  return (
    <section id="services" className="relative bg-black/50 py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            {t('services.title')}
          </h2>
          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-black/60 border border-white/25 p-6 transition-all duration-400 hover:border-brand-primary hover:bg-black/80"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 
                  size={24} 
                  className="text-brand-primary mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-400" 
                />
                <p className="text-lg text-white/90 leading-relaxed">
                  {service}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="mt-20 grid md:grid-cols-2 gap-8">
          <div className="relative h-80 overflow-hidden border border-white/25">
            <img
              src="https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZXxlbnwwfHx8fDE3NjcwNTEyNjN8MA&ixlib=rb-4.1.0&q=85"
              alt="Data Science Visualization"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="relative h-80 overflow-hidden border border-white/25">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxkYXRhJTIwc2NpZW5jZXxlbnwwfHx8fDE3NjcwNTEyNjN8MA&ixlib=rb-4.1.0&q=85"
              alt="Data Analytics"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
