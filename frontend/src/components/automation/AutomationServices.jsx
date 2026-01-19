// ==========================================
// FICHIER 2: AutomationServices.jsx
// ==========================================
import React from 'react';
import { Workflow, GitBranch, MessageSquare, Shield, Zap, RefreshCw } from 'lucide-react';

function AutomationServices() {
  const services = [
    {
      icon: Workflow,
      title: "Automatisation de workflows",
      description: "Connectez vos outils et automatisez vos processus répétitifs pour gagner un temps précieux.",
      features: ["Workflows personnalisés", "Intégrations illimitées", "Déclencheurs automatiques"]
    },
    {
      icon: GitBranch,
      title: "Intégrations multi-outils",
      description: "Connectez tous vos outils favoris : Slack, Gmail, Google Sheets, CRM, et bien plus.",
      features: ["500+ intégrations", "API personnalisées", "Webhooks avancés"]
    },
    {
      icon: Zap,
      title: "Workflows sur mesure",
      description: "Chaque entreprise est unique. Nous créons des automatisations adaptées à vos besoins spécifiques.",
      features: ["Analyse de vos besoins", "Développement custom", "Support dédié"]
    },
    {
      icon: MessageSquare,
      title: "Formation & Accompagnement",
      description: "Apprenez à maîtriser n8n et créez vos propres workflows avec nos formations expertes.",
      features: ["Sessions de formation", "Documentation complète", "Support continu"]
    },
    {
      icon: Shield,
      title: "Infrastructure sécurisée",
      description: "Vos données sont protégées avec notre infrastructure cloud hautement sécurisée.",
      features: ["Chiffrement SSL/TLS", "Backups automatiques", "Conformité RGPD"]
    },
    {
      icon: RefreshCw,
      title: "Maintenance & Support",
      description: "Un support réactif et une maintenance proactive pour garantir la disponibilité de vos workflows.",
      features: ["Support 24/7", "Mises à jour régulières", "Monitoring en temps réel"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nos Services d'Automatisation
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Des solutions complètes pour transformer votre productivité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="group bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10">
                <div className="bg-cyan-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AutomationServices;