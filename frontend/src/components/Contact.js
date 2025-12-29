import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Mail } from 'lucide-react';
import { mockContactSubmit } from '../mock';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // Using mock for now
      const result = await mockContactSubmit(formData);
      
      if (result.success) {
        setStatus({ type: 'success', message: t('contact.success') });
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus({ type: 'error', message: t('contact.error') });
      }
    } catch (error) {
      setStatus({ type: 'error', message: t('contact.error') });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    }
  };

  return (
    <section id="contact" className="relative bg-black py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/25 mb-4">
            <Mail size={20} className="text-brand-primary" />
            <span className="text-sm text-white/85 font-medium">contact@kymnscorp.com</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-semibold text-white">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-white/85 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('contact.namePlaceholder')}
                required
                className="w-full px-6 py-4 bg-black border border-white/25 text-white placeholder-white/50 focus:border-brand-primary focus:outline-none transition-colors duration-300 text-lg"
                style={{ borderRadius: '0px' }}
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('contact.emailPlaceholder')}
                required
                className="w-full px-6 py-4 bg-black border border-white/25 text-white placeholder-white/50 focus:border-brand-primary focus:outline-none transition-colors duration-300 text-lg"
                style={{ borderRadius: '0px' }}
              />
            </div>
          </div>

          <div>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder={t('contact.companyPlaceholder')}
              className="w-full px-6 py-4 bg-black border border-white/25 text-white placeholder-white/50 focus:border-brand-primary focus:outline-none transition-colors duration-300 text-lg"
              style={{ borderRadius: '0px' }}
            />
          </div>

          <div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t('contact.messagePlaceholder')}
              required
              rows={6}
              className="w-full px-6 py-4 bg-black border border-white/25 text-white placeholder-white/50 focus:border-brand-primary focus:outline-none transition-colors duration-300 text-lg resize-none"
              style={{ borderRadius: '0px' }}
            />
          </div>

          {status.message && (
            <div 
              className={`p-4 border text-center ${
                status.type === 'success' 
                  ? 'bg-brand-primary/10 border-brand-primary text-brand-primary' 
                  : 'bg-red-500/10 border-red-500 text-red-400'
              }`}
              style={{ borderRadius: '0px' }}
            >
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full group"
            style={{
              background: '#00FFD1',
              color: '#000000',
              border: 'none',
              borderRadius: '0px',
              padding: '16px 32px',
              fontSize: '18px',
              fontWeight: '500',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.4s ease-in-out',
              minHeight: '60px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent" />
                {t('contact.submit')}...
              </>
            ) : (
              <>
                {t('contact.submit')}
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
