import React, { useState } from 'react';
import { Send, Mail } from 'lucide-react';
import { submitContact } from '../services/contact';

const Contact = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      await submitContact({
        full_name: formData.full_name,
        email: formData.email,
        message: formData.message,
        company: formData.company || undefined,
      });

      setSubmitStatus('success');
      setSubmitMessage('Message envoyé ✅');

      setFormData({
        full_name: '',
        email: '',
        company: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(error?.message || 'Erreur lors de l’envoi. Réessaie.');
      console.error('Contact submit error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Mail className="w-4 h-4 text-[#7fffd4]" />
              <span className="text-sm text-white/85 font-medium">contact@kymnscorp.com</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Let's Collaborate
            </h2>

            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Ready to transform your business with AI and data science?
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#7fffd4] transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your professional email"
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#7fffd4] transition-colors"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#7fffd4] transition-colors"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project..."
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-[#7fffd4] transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full sm:w-auto px-8 py-4 bg-[#7fffd4] text-black font-semibold rounded-lg hover:bg-[#7fffd4]/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {submitStatus && (
                  <div
                    className={`text-sm font-medium px-4 py-2 rounded-lg border ${
                      submitStatus === 'success'
                        ? 'text-green-300 border-green-300/20 bg-green-300/10'
                        : 'text-red-300 border-red-300/20 bg-red-300/10'
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
