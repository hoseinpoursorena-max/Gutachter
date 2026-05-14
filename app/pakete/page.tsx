import { PackagesShowcase } from "@/components/PackagesShowcase";
import { SectionTitle } from "@/components/SectionTitle";

const comparison = [
  ["Premium-Profil mit Vertrauensstruktur", "Ja", "Ja", "Priorisiert"],
  ["Profiltext, der Staerke erklaert", "Ja", "Erweitert", "Erweitert"],
  ["Sichtbarkeitscheck", "Initial", "Initial + monatlich", "Initial + monatlich"],
  ["Wettbewerbsblick", "Basis", "Erweitert", "Tieferes Tracking"],
  ["Bewertungen im Blick", "Basis", "Erweitert", "Advanced"],
  ["Bewertungsprozess", "Vorlage", "Support", "Support + Strategie"],
  ["Monatsreport", "Basis", "Sichtbarkeit + Reputation", "Strategisch"],
  ["Google Business Hebel", "-", "Ja", "Optional vertieft"],
  ["Lokale SEO-Empfehlungen", "-", "-", "Ja"],
  ["Strategie-Call", "-", "-", "Monatlich"],
];

export default function PaketePage() {
  return (
    <>
      <PackagesShowcase />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Vergleich" title="Was in welchem Paket enthalten ist" text="Die Pakete bauen bewusst aufeinander auf: vom professionellen Start bis zur lokalen Autoritaetsposition." />
        <div className="mt-8 overflow-x-auto rounded-xl border border-line bg-white shadow-soft">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] bg-ink text-sm font-black text-white">
              <div className="p-4">Leistung</div>
              <div className="p-4">Launch</div>
              <div className="p-4">Growth</div>
              <div className="p-4">Local Authority</div>
            </div>
            {comparison.map((row) => (
              <div key={row[0]} className="grid grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] border-t border-line text-sm">
                {row.map((cell, index) => (
                  <div key={`${row[0]}-${cell}`} className={`p-4 ${index === 0 ? "font-bold text-ink" : "font-semibold text-graphite"}`}>
                    {cell}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
