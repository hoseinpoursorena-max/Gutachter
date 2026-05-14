import { FAQ } from "./FAQ";
import { CTAButton } from "./CTAButton";
import { PackageCard } from "./PackageCard";
import { SectionTitle } from "./SectionTitle";
import { packages, packageFaqs } from "@/data/mockData";

type PackagesShowcaseProps = {
  compact?: boolean;
};

export function PackagesShowcase({ compact = false }: PackagesShowcaseProps) {
  return (
    <section className="bg-white">
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${compact ? "py-16" : "py-20"}`}>
        <SectionTitle
          eyebrow="Pakete"
          title="Ein einfacher Eintrag reicht nicht, wenn Wettbewerber online staerker wirken."
          text="Unsere Pakete kombinieren Portalprofil, Bewertungsprozess, Reputationsueberwachung und Wettbewerbsblick zu einem System, das Ihren digitalen Auftritt planbarer verbessert."
          align="center"
        />
        <p className="mx-auto mt-6 max-w-3xl rounded-full border border-trust/20 bg-emerald-50 px-4 py-2 text-center text-sm font-black text-trust">
          Schon ein zusaetzlicher qualifizierter Auftrag pro Monat kann die Investition oft wirtschaftlich rechtfertigen.
        </p>
        <p className="mx-auto mt-5 max-w-3xl text-center text-base font-semibold leading-7 text-graphite">
          Das Ziel ist nicht mehr Technik. Das Ziel ist mehr Vertrauen, klarere Anfragewege und bessere Chancen auf qualifizierte Kontakte.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((tier) => <PackageCard key={tier.name} tier={tier} />)}
        </div>
        <div className="mt-10 rounded-xl border border-line bg-mist p-6 text-center shadow-card">
          <h3 className="text-2xl font-black text-ink">Unsicher, welches Paket passt?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-6 text-graphite">
            Starten Sie mit dem kostenlosen Sichtbarkeitscheck. Danach sehen Sie klarer, ob Launch, Growth oder Local Authority sinnvoll ist.
          </p>
          <CTAButton href="/sichtbarkeitscheck" className="mt-5">Kostenlosen Check anfordern</CTAButton>
        </div>
        <p className="mt-6 rounded-lg bg-white p-5 text-sm leading-6 text-graphite ring-1 ring-line">
          Werbebudget ist nicht enthalten. Wir verkaufen oder erstellen keine Fake-Bewertungen. Ergebnisse haengen von Standort, Wettbewerb, Ausgangslage und Umsetzung ab.
        </p>
        <div className="mt-12">
          <SectionTitle eyebrow="FAQ" title="Haeufige Fragen zu Sichtbarkeitspaketen" align="center" />
          <div className="mx-auto mt-8 max-w-4xl">
            <FAQ items={packageFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
