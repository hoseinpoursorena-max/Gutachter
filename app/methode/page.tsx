import { Search, ShieldCheck, Star, TrendingUp } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";

const method = [
  { title: "Visibility", text: "Wir machen sichtbar, wofuer Ihr Buero steht und wo lokale Such- und Portalchancen liegen.", icon: Search },
  { title: "Trust", text: "Wir strukturieren Nachweise, Leistungen, Bewertungen und Kontaktpunkte so, dass Vertrauen schneller entsteht.", icon: ShieldCheck },
  { title: "Reputation", text: "Wir beobachten Bewertungen und helfen bei einem sauberen Prozess fuer echte Kundenstimmen.", icon: Star },
  { title: "Inquiry Optimization", text: "Wir verbessern die Wege von Aufmerksamkeit zu qualifizierter Anfrage mit klarer CTA- und Profilstruktur.", icon: TrendingUp },
];

export default function MethodePage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle
          eyebrow="Methode"
          title="Sichtbarkeit, Vertrauen, Reputation und Anfrageoptimierung"
          text="Gutachter Wachstum ist kein Verzeichnis-Eintrag, sondern ein systematischer Aufbau von digitaler Praesenz fuer professionelle Sachverstaendige."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {method.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-line bg-mist p-6">
                <Icon className="h-8 w-8 text-trust" />
                <h2 className="mt-5 text-xl font-bold text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-graphite">{item.text}</p>
              </article>
            );
          })}
        </div>
        <div className="mt-10 rounded-lg border border-line bg-white p-6 text-sm leading-6 text-graphite shadow-card">
          Wir arbeiten mit realistischen Verbesserungen statt Rankingversprechen: bessere Profilqualitaet, sauberer Review-Prozess, Wettbewerbsblick, kontinuierliche Aufgaben und transparente Monatsberichte.
        </div>
      </div>
    </section>
  );
}
