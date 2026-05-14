"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type LeadFormProps = {
  context?: string;
};

const challenges = [
  "Zu wenige Anfragen",
  "Schwache Google Sichtbarkeit",
  "Zu wenige Bewertungen",
  "Starke Wettbewerber",
  "Keine klare Online Strategie",
];

export function LeadForm({ context = "Allgemein" }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    console.log("Leadformular", { context, ...data });
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-line bg-white p-5 shadow-soft md:p-7">
      <div className="mb-6 rounded-lg bg-mist p-4">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-trust">Kostenloser Check</p>
        <h2 className="mt-2 text-2xl font-black text-ink">Ihre Angaben fuer die erste Einschaetzung</h2>
        <p className="mt-2 text-sm leading-6 text-graphite">Antwort innerhalb von 24-48 Stunden nach Pruefung der Angaben.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Name
          <input name="name" required className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Company / Gutachterbuero
          <input name="company" required className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Stadt
          <input name="city" required className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          E-Mail
          <input type="email" name="email" required className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Telefon
          <input name="phone" className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink">
          Website URL
          <input name="website" type="url" placeholder="https://" className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink md:col-span-2">
          Aktuelle Haupt-Herausforderung
          <select name="challenge" className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust">
            {challenges.map((challenge) => (
              <option key={challenge}>{challenge}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-ink md:col-span-2">
          Nachricht
          <textarea name="message" rows={4} className="rounded-md border border-line px-3 py-3 font-normal outline-none focus:border-trust" />
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-trust px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0d665f] md:w-auto"
      >
        Kostenlosen Sichtbarkeitscheck anfordern
        <Send className="h-4 w-4" />
      </button>
      {submitted && <p className="mt-4 text-sm font-semibold text-trust">Danke. Die Formulardaten wurden lokal in der Konsole ausgegeben.</p>}
      <p className="mt-4 text-xs leading-5 text-graphite">
        Hinweis: Ergebnisse haengen von Standort, Wettbewerb, Markt und Reaktionsgeschwindigkeit ab. Wir verkaufen keine Fake-Bewertungen.
      </p>
    </form>
  );
}
