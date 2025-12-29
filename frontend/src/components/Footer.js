import React from 'react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-white/25 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col items-center space-y-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <span className="text-2xl font-semibold text-white">KymnsCorp</span>
          </div>

          {/* Tagline */}
          <p className="text-lg text-white/70 max-w-md">
            {t('footer.tagline')}
          </p>

          {/* Domain */}
          <a 
            href="https://kymnscorp.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-brand-primary hover:text-white transition-colors duration-300 text-lg font-medium"
          >
            kymnscorp.com
          </a>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-white/25" />

          {/* Copyright */}
          <div className="space-y-2">
            <p className="text-sm text-white/60">
              © {currentYear} KymnsCorp. {t('footer.rights')}
            </p>
            <p className="text-sm text-white/60">
              {t('footer.powered')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
