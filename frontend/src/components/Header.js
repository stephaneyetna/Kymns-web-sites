import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';
import LanguageSelector from './LanguageSelector';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'poles', href: '#poles' },
    { key: 'services', href: '#services' },
    { key: 'products', href: '#products' },
    { key: 'contact', href: '#contact' }
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-black/95 backdrop-blur-md' : 'bg-black'
      }`}
      style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.25)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group" onClick={(e) => scrollToSection(e, '#home')}>
          <Logo className="h-10 w-10 transition-transform duration-400 group-hover:scale-110" />
          <span className="text-xl font-semibold text-white">KymnsCorp</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-base text-white/60 hover:text-white transition-colors duration-300 font-medium"
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </nav>

        {/* Desktop Language Selector */}
        <div className="hidden lg:block">
          <LanguageSelector />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black border-t border-white/25">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-base text-white/80 hover:text-white transition-colors duration-300 py-2"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
            <div className="pt-2 border-t border-white/25">
              <LanguageSelector />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
