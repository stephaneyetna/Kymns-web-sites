import React, { useMemo, useState } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";

export default function AutomationPricing() {
  const [billing, setBilling] = useState("monthly"); // monthly | yearly (pour support)

  const supportNote = useMemo(() => {
    if (billing === "yearly") return "Support annuel (–20% vs mensuel)";
    return "Support mensuel";
  }, [billing]);

  const plans = useMemo(
    () => [
      {
        name: "Découverte",
        badge: "Gratuit",
        price: "0€",
        subtitle: "Pour cadrer vite (et bien)",
        features: [
          "Call 30 min",
          "Audit express de vos processus",
          "Liste d'automatisations à ROI rapide",
          "Estimation + plan de mise en place",
        ],
        cta: "Réserver un audit",
        highlighted: false,
      },
      {
        name: "Starter",
        badge: "À partir de",
        price: "490€",
        subtitle: "Démarrer simplement",
        features: [
          "1–3 workflows simples",
          "1–2 intégrations (Gmail, Sheets, Slack…)",
          "Mise en production + tests",
          "Mini documentation + prise en main",
        ],
        support: billing === "yearly" ? "à partir de 950€/an" : "à partir de 99€/mois",
        cta: "Choisir Starter",
        highlighted: false,
      },
      {
        name: "Business",
        badge: "Recommandé",
        price: "1 500€",
        subtitle: "Le pack qui fait gagner du temps",
        features: [
          "5–10 workflows",
          "Intégrations avancées (API, webhooks)",
          "Monitoring + alerting (logs, erreurs)",
          "Documentation + formation",
          "Support inclus 1 mois",
        ],
        support: billing === "yearly" ? "à partir de 2 400€/an" : "à partir de 249€/mois",
        cta: "Demander un devis",
        highlighted: true,
      },
      {
        name: "Enterprise",
        badge: "Sur devis",
        price: "4 000€+",
        subtitle: "Pour les besoins complexes",
        features: [
          "Workflows illimités",
          "Multi-équipes / multi-process",
          "Sécurité renforcée + gouvernance",
          "Infrastructure dédiée possible",
          "Support prioritaire",
        ],
        support: "Sur devis",
        cta: "Parler à un expert",
        highlighted: false,
      },
    ],
    [billing]
  );

  return (
    <section id="pricing" className="relative py-20 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-sm font-medium">Tarification</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">Des offres claires, un ROI rapide</h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Des packs “à partir de” pour s’adapter à votre complexité. L’objectif : automatiser
              ce qui vous fait gagner du temps dès les premières semaines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-1 inline-flex">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  billing === "monthly" ? "bg-cyan-500 text-black" : "text-slate-300 hover:text-white"
                }`}
              >
                Support mensuel
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  billing === "yearly" ? "bg-cyan-500 text-black" : "text-slate-300 hover:text-white"
                }`}
              >
                Support annuel
              </button>
            </div>
            <div className="text-sm text-slate-400">{supportNote}</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 border backdrop-blur-sm ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-cyan-500/15 to-slate-900/40 border-cyan-500/40 shadow-lg shadow-cyan-500/10"
                    : "bg-slate-900/40 border-slate-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}

                {!plan.highlighted && (
                  <div className="text-xs text-slate-300 bg-black/30 border border-slate-800 inline-flex px-3 py-1 rounded-full mb-4">
                    {plan.badge}
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{plan.subtitle}</p>

                <div className="mb-5">
                  <div className="text-4xl font-bold">{plan.price}</div>
                  {plan.support && (
                    <div className="text-sm text-slate-400 mt-1">Support : {plan.support}</div>
                  )}
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-slate-200">
                      <Check className="w-5 h-5 text-cyan-400 mt-0.5" />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-semibold transition border ${
                    plan.highlighted
                      ? "bg-cyan-500 hover:bg-cyan-600 text-black border-cyan-500"
                      : "bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-5 h-5" />
                </a>

                <p className="text-xs text-slate-500 mt-3">
                  Les prix varient selon les outils, le volume, et la complexité (API, multi-étapes, validation).
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 text-slate-400 text-sm">
            Besoin d’un pack sur mesure ? Aucun souci — on part d’un audit, puis on adapte le scope.
          </div>
        </div>
      </div>
    </section>
  );
}