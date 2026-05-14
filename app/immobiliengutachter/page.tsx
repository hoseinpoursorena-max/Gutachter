import { VerticalLanding } from "@/components/VerticalLanding";

export default function ImmobiliengutachterPage() {
  return (
    <VerticalLanding
      eyebrow="Immobiliengutachter"
      title="Verlieren Sie Bewertungsanfragen an sichtbarere Immobiliengutachter?"
      subtitle="Wir helfen Immobiliengutachtern, online professioneller aufzutreten, Vertrauen aufzubauen und qualifizierte Anfragen fuer Verkehrswertgutachten, Kauf, Verkauf, Erbschaft oder Scheidung besser zu gewinnen."
      painLine="Bei Immobilienwerten entscheidet Vertrauen oft vor dem ersten Gespraech."
      roiBadge="Bei hochwertigen Bewertungsauftraegen kann bereits eine zusaetzliche qualifizierte Anfrage den Unterschied machen."
      focus="Fuer Verkehrswerte, Hauskauf, Verkauf, Erbschaft, Scheidung und Finanzierung."
      checkTitle="Immobilien-Anfrage Check"
      checkRows={[
        { label: "Lokale Sichtbarkeit", value: "68/100" },
        { label: "Wettbewerberdruck", value: "mittel-hoch" },
        { label: "Vertrauenssignale", value: "ausbaufaehig" },
        { label: "Anfragewege", value: "2 Hebel" },
      ]}
      checkStrip="Wir zeigen, welche Signale bei Verkehrswertgutachten zuerst staerker wirken sollten."
      pains={[
        { title: "Interessenten vergleichen online", text: "Bei Kauf, Verkauf, Finanzierung oder Erbschaft stehen oft mehrere Gutachter nebeneinander." },
        { title: "Vertrauen entsteht zu langsam", text: "Wenn Profil, Bewertungen und Nachweise schwach wirken, bleibt die Anfrage aus." },
        { title: "Leistungen wirken unklar", text: "Verkehrswertgutachten, Kurzgutachten und Beratung brauchen klare Orientierung." },
        { title: "Bewertungen werden nicht genutzt", text: "Gute Erfahrungen werden online oft nicht sichtbar genug gemacht." },
        { title: "Wettbewerber wirken praesenter", text: "Nicht immer gewinnt der beste Bewerter - oft der professionellere erste Eindruck." },
      ]}
      solution="Das System macht Ihre Kompetenz bei Immobilienbewertung sichtbar: mit strukturiertem Profil, klaren Leistungsbereichen, Bewertungsprozess und Wettbewerbsblick."
      included={[
        { title: "Premium Profil fuer Immobilienbewertung", text: "Ein serioeser Auftritt fuer Verkehrswertgutachten, Kauf, Verkauf, Erbschaft, Scheidung und Finanzierung." },
        { title: "Sichtbarkeitscheck", text: "Wir pruefen, wo Ihr Buero bei relevanten lokalen Suchen schwach wirkt." },
        { title: "Wettbewerbervergleich", text: "Sie sehen, welche Immobiliengutachter online sichtbarer oder vertrauensstaerker auftreten." },
        { title: "ReputationCloud Monitoring", text: "Bewertungen und Vertrauenssignale werden beobachtet." },
        { title: "Bewertungsprozess", text: "Echte Kundenstimmen werden sauberer und systematischer angefragt." },
        { title: "Monatsreport", text: "Klare naechste Schritte fuer Sichtbarkeit, Profilqualitaet und Anfragewege." },
      ]}
      roiText="Bei Verkehrswertgutachten, Erbschafts- oder Verkaufsthemen ist Vertrauen ein entscheidender Faktor. Ein zusaetzlicher qualifizierter Auftrag kann den Paketwert schnell plausibel machen."
      context="Immobiliengutachter"
    />
  );
}
