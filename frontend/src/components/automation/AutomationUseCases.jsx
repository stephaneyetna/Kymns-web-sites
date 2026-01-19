import React from 'react';
import { Mail, FileSpreadsheet, Bell, Users, Calendar, TrendingUp } from 'lucide-react';

function AutomationUseCases() {
  const useCases = [
    {
      icon: FileSpreadsheet,
      title: "Synchronisation CRM → Google Sheets",
      description: "Synchronisez automatiquement vos contacts et opportunités entre votre CRM et Google Sheets.",
      metrics: { time: "15h", frequency: "par semaine" }
    },
    {
      icon: Bell,
      title: "Notifications Slack automatiques",
      description: "Recevez des alertes instantanées sur Slack pour chaque événement important de vos outils.",
      metrics: { time: "10h", frequency: "par semaine" }
    },
    {
      icon: Mail,
      title: "Traitement automatique d'emails",
      description: "Triez, classez et répondez automatiquement à vos emails selon des règles personnalisées.",
      metrics: { time: "8h", frequency: "par semaine" }
    },
    {
      icon: TrendingUp,
      title: "Génération de rapports hebdomadaires",
      description: "Créez et envoyez automatiquement des rapports consolidés de vos données business.",
      metrics: { time: "12h", frequency: "par mois" }
    },
    {
      icon: Users,
      title: "Onboarding automatisé de clients",
      description: "Automatisez l'inscription, la création de comptes et l'envoi de ressources à vos nouveaux clients.",
      metrics: { time: "20h", frequency: "par mois" }
    },
    {
      icon: Calendar,
      title: "Planification et rappels intelligents",
      description: "Gérez vos rendez-vous avec des rappels automatiques et une synchronisation multi-calendriers.",
      metrics: { time: "5h", frequency: "par semaine" }
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Cas d'Usage Concrets</h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">Découvrez comment nos clients gagnent du temps chaque jour</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-cyan-500/10 p-3 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{useCase.title}</h3>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mb-4">{useCase.description}</p>

                <div className="flex items-center gap-2 pt-4 border-t border-slate-800">
                  <div className="bg-green-500/10 px-3 py-1 rounded-full">
                    <span className="text-green-400 text-xs font-semibold">
                      Économie: {useCase.metrics.time} {useCase.metrics.frequency}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Et ce n'est qu'un début...</h3>
            <p className="text-slate-300 mb-6">Des centaines d'autres possibilités d'automatisation vous attendent. Discutons de vos besoins spécifiques !</p>
            <a href="#contact" className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 py-3 rounded-lg transition-all">Discuter de mon projet</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AutomationUseCases;