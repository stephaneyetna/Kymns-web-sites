import React, { useMemo, useState } from "react";
import { ArrowRight, Calendar, Mail, ShieldCheck, Clock } from "lucide-react";

const BOOKING_URL = "https://calendar.app.google/T6cUVhEHLHmAAtVv6";

export default function AutomationCTA() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    message: "",
  });

  const demoMailto = useMemo(() => {
    const subject = "Demande de démo — Automation Suite (KymnsCorp)";
    const body = [
      "Bonjour,",
      "",
      "Je souhaite réserver une démo pour discuter d’un projet d’automatisation.",
      "",
      "Nom :",
      "Entreprise :",
      "Email :",
      "",
      "Contexte / objectifs :",
      "",
      "Merci,",
    ].join("\n");
    return `mailto:contact@kymnscorp.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = "Demande — Automation Suite (KymnsCorp)";
    const body = [
      "Bonjour,",
      "",
      "Voici ma demande :",
      "",
      `Nom : ${form.fullName || "-"}`,
      `Email : ${form.email || "-"}`,
      `Entreprise : ${form.company || "-"}`,
      "",
      "Message :",
      form.message || "-",
      "",
      "Merci,",
    ].join("\n");

    const mailto = `mailto:contact@kymnscorp.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative py-20 bg-gradient-to-b from-black via-slate-950 to-black text-white"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Prêt à automatiser votre prochain process ?
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Réservez une démo gratuite ou envoyez-nous votre besoin. On vous répond avec une
              proposition claire (et réaliste) pour gagner du temps rapidement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bloc RDV */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-semibold">Réserver une démo</h3>
              </div>

              <p className="text-slate-300 mb-6">
                Une démo de 20–30 min pour comprendre vos outils, vos tâches répétitives et identifier
                les automatisations à ROI rapide.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3 text-slate-300">
                  <Clock className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <span>Réponse rapide (généralement sous 24h)</span>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                  <ShieldCheck className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <span>Approche sécurisée : logs, alerting, documentation</span>
                </div>
                <div className="flex items-start gap-3 text-slate-300">
                  <Mail className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <span>Contact : contact@kymnscorp.com</span>
                </div>
              </div>

              {/* ✅ FIX: le bouton ouvre le lien Google RDV (pas un mailto) */}
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-cyan-500/30"
              >
                Réserver une démo gratuite
                <ArrowRight className="w-5 h-5" />
              </a>

              <p className="text-xs text-slate-400 mt-3">
                Si le lien ne s’ouvre pas, vous pouvez aussi nous écrire :{" "}
                <a className="underline" href={demoMailto}>contact@kymnscorp.com</a>
              </p>
            </div>

            {/* Formulaire */}
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-cyan-400" />
                <h3 className="text-2xl font-semibold">Demander un devis</h3>
              </div>

              <p className="text-slate-300 mb-6">
                Décrivez votre besoin (outils, volume, fréquence). On revient vers vous avec une
                estimation “à partir de” + un plan de mise en place.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="w-full bg-black/40 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Votre email pro"
                    className="w-full bg-black/40 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                  />
                </div>

                <input
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Entreprise (optionnel)"
                  className="w-full bg-black/40 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre besoin (outils, process, objectif, délai)…"
                  rows={6}
                  className="w-full bg-black/40 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-4 rounded-xl transition-all border border-slate-700"
                >
                  Envoyer ma demande
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-slate-400">
                  En cliquant, votre client mail s’ouvrira avec votre message pré-rempli.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
