import { VerticalLanding } from "@/components/VerticalLanding";

export default function BaugutachterPage() {
  return (
    <VerticalLanding
      eyebrow="Baugutachter & Bausachverstaendige"
      title="Ihre Expertise hilft nur, wenn Bauherren Sie online finden und Ihnen sofort vertrauen."
      subtitle="Wir helfen Baugutachtern und Bausachverstaendigen, ihre Sichtbarkeit, Vertrauenssignale und Anfragewege zu verbessern - fuer Themen wie Bauschaeden, Baumaengel, Feuchtigkeit, Schimmel und Bauabnahme."
      painLine="Bei Schaeden am Bau suchen Kunden keine schoene Werbung. Sie suchen Sicherheit, Kompetenz und schnelle Orientierung."
      roiBadge="Ein zusaetzlicher qualifizierter Auftrag kann die Investition schnell rechtfertigen."
      focus="Fuer Baugutachter, die komplexe Schaeden serioes und sichtbar erklaeren wollen."
      checkTitle="Bau-Anfrage Check"
      checkRows={[
        { label: "Lokale Sichtbarkeit", value: "71/100" },
        { label: "Themenstaerke", value: "Bauschaeden" },
        { label: "Vertrauenssignale", value: "Potenzial" },
        { label: "Anfragewege", value: "unklar" },
      ]}
      checkStrip="Wir zeigen, welche Hebel bei Bauschaeden, Baumangel und Bauabnahme zuerst zaehlen."
      pains={[
        { title: "Fachautoritaet wird nicht sofort sichtbar", text: "Bei Bauschaeden und Baumangel entscheidet Vertrauen sehr frueh." },
        { title: "Themen wirken austauschbar", text: "Feuchtigkeit, Schimmel, Sanierung und Bauabnahme brauchen klare Profilstruktur." },
        { title: "Nachweise bleiben ungenutzt", text: "Bewertungen, Leistungen und Ablauf werden online oft zu schwach dargestellt." },
        { title: "Wettbewerber dominieren Suchanfragen", text: "Wer sichtbarer wirkt, bekommt haeufig zuerst die Anfrage." },
        { title: "Anfragen sind schlecht qualifiziert", text: "Unklare Kontaktwege erzeugen mehr Rueckfragen und weniger passende Kontakte." },
      ]}
      solution="Wir strukturieren Ihren digitalen Auftritt nach Leistungen, Vertrauen und lokaler Auffindbarkeit, damit Bauherren und Eigentuemer schneller verstehen, warum Ihr Buero passt."
      included={[
        { title: "Premium Profil fuer Bausachverstand", text: "Ein klarer Auftritt fuer Bauschaeden, Baumangel, Feuchtigkeit, Schimmel, Bauabnahme und Sanierung." },
        { title: "Sichtbarkeitscheck", text: "Wir pruefen, welche Schadenthemen und lokalen Suchchancen heute schwach wirken." },
        { title: "Wettbewerbervergleich", text: "Sie sehen, welche Baugutachter online Vertrauen und Orientierung besser aufbauen." },
        { title: "Reputation Monitoring", text: "Bewertungen und Vertrauenssignale werden laufend beobachtet." },
        { title: "Bewertungsprozess", text: "Echte Kundenbewertungen werden sauberer und systematischer angefragt." },
        { title: "Monatsreport", text: "Konkrete Aufgaben fuer Profil, Vertrauen und Anfragewege." },
      ]}
      roiText="Bei Bauabnahme, Feuchtigkeit, Schimmel oder Sanierung kann eine einzige passende Anfrage erheblichen Wert haben. Das Paket schafft keine Garantie, aber eine professionellere Ausgangslage."
      context="Baugutachter"
    />
  );
}
