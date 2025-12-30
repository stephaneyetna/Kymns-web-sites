import React, { useState } from "react";
import { submitContact } from "../services/contact";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "" });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "loading", text: "Envoi..." });

    try {
      await submitContact({
        full_name: fullName,   // <- on envoie full_name (plus propre)
        company,
        email,
        message,
      });
      setStatus({ type: "success", text: "Message envoyé ✅" });
      setFullName(""); setCompany(""); setEmail(""); setMessage("");
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Erreur" });
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", padding: 16 }}>
      <h2 style={{ fontSize: 24, marginBottom: 12 }}>Contact</h2>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
        <input
          placeholder="Nom complet"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          placeholder="Entreprise (optionnel)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          required
        />
        <button type="submit" disabled={status.type === "loading"}>
          Envoyer
        </button>
      </form>

      {status.type !== "idle" && (
        <p style={{ marginTop: 12 }}>
          {status.text}
        </p>
      )}
    </div>
  );
}
