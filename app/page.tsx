import { ArrowUpRight } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { VisibilitySystemMockup } from "@/components/InsightMockups";
import { PackagesShowcase } from "@/components/PackagesShowcase";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionTitle } from "@/components/SectionTitle";
import { TrustBadge } from "@/components/TrustBadge";
import { pillars, targetGroups } from "@/data/mockData";

const steps = [
  { title: "Analyse", text: "Wir pruefen Sichtbarkeit, Bewertungen, Profilqualitaet und Wettbewerb in Ihrer Region." },
  { title: "Positionierung", text: "Ihr Angebot wird klarer, professioneller und vertrauensstaerker dargestellt." },
  { title: "Reputation", text: "Bewertungen werden beobachtet und echte Kundenanfragen fuer Feedback strukturiert." },
  { title: "Reporting", text: "Sie sehen monatlich, was sich bewegt und welche Aufgaben den naechsten Hebel liefern." },
];

export default function Home() {
  return (
    <>
      <section className="premium-grid bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:py-24 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-trust">Gutachter Wachstum</p>
            <h1 className="mt-5 text-4xl font-black leading-tight text-ink md:text-6xl">
              Verlieren Sie Anfragen, weil Wettbewerber online staerker wirken?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite">
              Gutachter Wachstum zeigt, wo Ihr Buero digital Anfrage-Chancen verliert - und baut daraus ein System fuer mehr Sichtbarkeit, Vertrauen und qualifizierte Kontakte.
            </p>
            <p className="mt-5 inline-flex rounded-full border border-trust/20 bg-emerald-50 px-4 py-2 text-sm font-black text-trust">
              Schon ein zusaetzlicher qualifizierter Auftrag pro Monat kann die Investition oft wirtschaftlich rechtfertigen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="/sichtbarkeitscheck">Kostenlosen Sichtbarkeitscheck anfordern</CTAButton>
              <CTAButton href="/pakete" variant="secondary">Pakete ansehen</CTAButton>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <TrustBadge>Serioese B2B Plattform</TrustBadge>
              <TrustBadge>Fuer lokale Experten</TrustBadge>
              <TrustBadge>Keine Fake-Bewertungen</TrustBadge>
            </div>
          </div>
          <VisibilitySystemMockup />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Problem" title="Fachliche Qualitaet allein gewinnt online keine Anfrage." text="Wenn Wettbewerber bei Google, im Portal oder ueber Bewertungen staerker wirken, entsteht Vertrauen oft zuerst dort - nicht zwingend beim fachlich besten Buero." />
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Produktpfeiler" title="Drei Hebel fuer Wachstum" align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
                  <Icon className="h-8 w-8 text-trust" />
                  <h3 className="mt-5 text-xl font-bold text-ink">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-graphite">{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-ink p-7 text-white shadow-soft md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-signal">Positionierung</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">Kein Verzeichniseintrag. Ein Anfrage-System.</h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-white/80">
            Das Portalprofil ist nur ein Teil. Entscheidend ist die Kombination aus Sichtbarkeit, Reputation, Wettbewerbervergleich, Bewertungsprozess und laufender Optimierung.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Ablauf" title="So wird aus einem Profil ein Wachstumssystem" align="center" />
        <div className="mt-10"><ProcessSteps steps={steps} /></div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Zielgruppen" title="Fuer Gutachter mit lokalem Anspruch" text="Der erste kommerzielle Fokus liegt auf KFZ-Gutachtern in NRW, die Methode ist aber auch fuer Immobilien- und Baugutachter ausgelegt." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {targetGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="rounded-lg border border-line bg-mist p-6">
                  <Icon className="h-8 w-8 text-trust" />
                  <h3 className="mt-5 text-xl font-bold text-ink">{group.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-graphite">{group.text}</p>
                  <a href={`/${group.title.toLowerCase().replace("ä", "ae").replace(" ", "-")}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-trust">
                    Seite ansehen <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PackagesShowcase compact />

      <section className="bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 text-white sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal">Naechster Schritt</p>
            <h2 className="mt-3 text-3xl font-black">Kostenlosen Sichtbarkeitscheck anfordern</h2>
          </div>
          <CTAButton href="/sichtbarkeitscheck" variant="secondary">Jetzt starten</CTAButton>
        </div>
      </section>
    </>
  );
}
