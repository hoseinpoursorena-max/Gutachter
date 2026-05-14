import { VerticalLanding } from "@/components/VerticalLanding";

export default function KfzGutachterPage() {
  return (
    <VerticalLanding
      eyebrow="KFZ-Gutachter in NRW"
      title="Ihre Wettbewerber bekommen die Anfragen, die Sie online verlieren."
      subtitle="Wir helfen KFZ-Gutachtern, ihre digitale Sichtbarkeit, Bewertungen und Vertrauenssignale so zu verbessern, dass mehr qualifizierte Unfallkunden den Weg zu ihrem Buero finden."
      painLine="Wenn ein Unfallkunde nach einem Gutachter sucht, entscheidet oft der erste digitale Eindruck: Wer wirkt sichtbar, vertrauenswuerdig und schnell erreichbar?"
      roiBadge="Bereits 1 zusaetzlicher Gutachtenauftrag pro Monat kann die Paketkosten decken."
      focus="Fuer KFZ-Gutachter, die nicht laenger nur von Empfehlungen abhaengen wollen."
      checkTitle="KFZ-Anfrage Check"
      checkRows={[
        { label: "Lokale Sichtbarkeit", value: "74/100" },
        { label: "Wettbewerber vor Ihnen", value: "3" },
        { label: "Bewertungsprofil", value: "Potenzial" },
        { label: "Anfragewege", value: "unklar" },
      ]}
      checkStrip="Wir zeigen, welche Hebel zuerst verbessert werden sollten."
      problemTitle="Warum gute KFZ-Gutachter trotzdem Anfragen verlieren"
      pains={[
        { title: "Wettbewerber erscheinen vor Ihnen", text: "Nicht immer gewinnt der beste Gutachter - oft gewinnt der sichtbarere." },
        { title: "Bewertungen wirken schwaecher", text: "Zu wenige oder schlecht genutzte Bewertungen bremsen Vertrauen." },
        { title: "Ihr Profil verkauft Ihre Staerke nicht", text: "Fachliche Kompetenz wird online oft nicht klar genug sichtbar." },
        { title: "Anfragewege sind zu kompliziert", text: "Wenn Kontaktaufnahme nicht sofort klar ist, springt der Kunde ab." },
        { title: "Empfehlungen sind nicht planbar", text: "Empfehlungen sind wertvoll, aber kein skalierbares System." },
      ]}
      solution="Es verbindet Premium Portal Profile, ReputationCloud Monitoring, Bewertungsprozess, Wettbewerbervergleich, Google Business Optimierung und Monatsreport zu einem klaren Wachstumsprozess."
      included={[
        { title: "Premium Portal Profil", text: "Ein vertrauensstarker Auftritt, der erklaert, warum Kunden Ihr Buero kontaktieren sollten." },
        { title: "Sichtbarkeitscheck", text: "Wir zeigen, wo Sie heute gegen Wettbewerber verlieren." },
        { title: "Wettbewerbervergleich", text: "Sie sehen, was andere Bueros online besser machen." },
        { title: "Reputation Monitoring", text: "Bewertungen und Signale werden laufend beobachtet." },
        { title: "Bewertungsprozess", text: "Echte Kundenbewertungen werden sauberer und systematischer angefragt." },
        { title: "Monatsreport", text: "Jeden Monat klare Aufgaben statt Bauchgefuehl." },
      ]}
      roiText="Ein einzelner qualifizierter Gutachtenauftrag kann mehrere hundert Euro Umsatz bedeuten. Wenn durch bessere Sichtbarkeit und mehr Vertrauen nur ein zusaetzlicher Auftrag pro Monat entsteht, kann das Paket seine Kosten bereits decken."
      context="KFZ-Gutachter NRW"
    />
  );
}
