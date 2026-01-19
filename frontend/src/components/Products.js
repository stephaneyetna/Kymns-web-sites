import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Package, Loader2, Building2 } from 'lucide-react';

const Products = () => {
  const { t } = useTranslation();

  const products = [
    {
      key: 'pharmaBuddy',
      icon: Package,
      statusColor: '#00FFD1',
      image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsc3xlbnwwfHx8fDE3NjY5MzIzMjl8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      key: 'pharmaStock',
      icon: Loader2,
      statusColor: '#6FD2C0',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsc3xlbnwwfHx8fDE3NjY5MzIzMjl8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      key: 'automation',
      icon: Building2,
      statusColor: '#4D4D4D',
      image: 'https://images.pexels.com/photos/3184352/pexels-photo-3184352.jpeg',
      path: '/automation-suite'
    }
  ];

  return (
    <section id="products" className="relative bg-black/50 py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            {t('products.title')}
          </h2>
          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => {
            const Icon = product.icon;
            const Wrapper = product.path ? Link : 'div';
            const wrapperProps = product.path ? { to: product.path } : {};

            return (
              <Wrapper
                key={product.key}
                {...wrapperProps}
                className={product.path ? 'block' : undefined}
                aria-label={product.path ? t(`products.${product.key}.title`) : undefined}
              >
                <div
                  className={[
                    "group bg-black border border-white/25 overflow-hidden transition-all duration-400 hover:border-brand-primary hover:shadow-xl hover:shadow-brand-primary/20 hover:-translate-y-2",
                    product.path ? "cursor-pointer" : ""
                  ].join(" ")}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.image}
                      alt={t(`products.${product.key}.title`)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="p-3 border border-white/25 group-hover:border-brand-primary transition-colors duration-400">
                        <Icon size={28} className="text-brand-primary" />
                      </div>
                      <span
                        className="px-3 py-1 text-xs font-semibold border"
                        style={{
                          color: product.statusColor,
                          borderColor: product.statusColor,
                          borderRadius: '0px'
                        }}
                      >
                        {t(`products.${product.key}.status`)}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-white">
                      {t(`products.${product.key}.title`)}
                    </h3>

                    <p className="text-base text-white/80 leading-relaxed">
                      {t(`products.${product.key}.desc`)}
                    </p>
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
