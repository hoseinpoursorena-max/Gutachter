import { AlertTriangle, Euro, ShieldCheck } from "lucide-react";
import { CTAButton } from "./CTAButton";
import { FAQ } from "./FAQ";
import { BeforeAfterGrid, MarketCheckCard } from "./InsightMockups";
import { LeadForm } from "./LeadForm";
import { PackagesShowcase } from "./PackagesShowcase";
import { ProcessSteps } from "./ProcessSteps";
import { SectionTitle } from "./SectionTitle";
import { TrustBadge } from "./TrustBadge";
import { faqs } from "@/data/mockData";

type PainItem = {
  title: string;
  text: string;
};

type AssetItem = {
  title: string;
  text: string;
};

type VerticalLandingProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  focus: string;
  pains: PainItem[];
  solution: string;
  included: AssetItem[];
  roiText: string;
  context: string;
  painLine?: string;
  roiBadge?: string;
  problemTitle?: string;
  problemText?: string;
  solutionTitle?: string;
  packagesText?: string;
  checkTitle?: string;
  checkRows?: { label: string; value: string }[];
  checkStrip?: string;
};

const steps = [
  { title: "Sichtbarkeitscheck", text: "Wir pruefen Profil, Auffindbarkeit, Bewertungen und lokale Wettbewerber." },
  { title: "Profil & Reputation Setup", text: "Ihr Auftritt wird klarer, vertrauensstaerker und besser strukturiert." },
  { title: "Monitoring & Optimierung", text: "Bewertungen, Wettbewerber und Sichtbarkeit werden laufend beobachtet." },
  { title: "Mehr Anfrage-Chancen", text: "Ein professioneller Auftritt erhoeht die Chance auf qualifizierte Kontaktanfragen." },
];

export function VerticalLanding({
  eyebrow,
  title,
  subtitle,
  focus,
  pains,
  solution,
  included,
  roiText,
  context,
  painLine,
  roiBadge,
  problemTitle = "Warum gute Gutachter online trotzdem Anfragen verlieren",
  problemText = "Fachlich starke Bueros verlieren Anfrage-Chancen, wenn Wettbewerber online sichtbarer, vertrauenswuerdiger oder schneller erreichbar wirken.",
  solutionTitle = "Aus Sichtbarkeit wird Vertrauen. Aus Vertrauen werden Anfrage-Chancen.",
  packagesText = "Fuer viele Bueros reicht nicht mehr ein einfacher Eintrag. Entscheidend ist ein System, das Profil, Bewertungen, Wettbewerbsblick und Anfragewege zusammenbringt.",
  checkTitle,
  checkRows,
  checkStrip,
}: VerticalLandingProps) {
  return (
    <>
      <section className="premium-grid bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:py-24 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-trust">{eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-ink md:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite">{subtitle}</p>
            {painLine && (
              <p className="mt-5 max-w-2xl rounded-lg border border-line bg-white p-4 text-base font-bold leading-7 text-ink shadow-card">
                {painLine}
              </p>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="#lead">Kostenlosen Sichtbarkeitscheck anfordern</CTAButton>
              <CTAButton href="/pakete" variant="secondary">Pakete ansehen</CTAButton>
            </div>
            {roiBadge && (
              <p className="mt-5 inline-flex rounded-full border border-trust/20 bg-emerald-50 px-4 py-2 text-sm font-black text-trust">
                {roiBadge}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <TrustBadge>Keine Fake-Bewertungen</TrustBadge>
              <TrustBadge>Werbebudget separat</TrustBadge>
              <TrustBadge>Fuer Gutachter, nicht fuer Endkunden</TrustBadge>
            </div>
          </div>
          <MarketCheckCard title={checkTitle} rows={checkRows} strip={checkStrip} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Problem" title={problemTitle} text={problemText} />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {pains.map((pain) => (
            <div key={pain.title} className="rounded-lg border border-line bg-white p-5 shadow-card">
              <AlertTriangle className="h-6 w-6 text-signal" />
              <h3 className="mt-4 text-base font-black leading-6 text-ink">{pain.title}</h3>
              <p className="mt-2 text-sm font-semibold leading-6 text-graphite">{pain.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <SectionTitle eyebrow="Loesung" title={solutionTitle} text={`${focus} ${solution}`} />
          <div className="grid gap-4 md:grid-cols-2">
            {included.map((item) => (
              <div key={item.title} className="rounded-lg border border-line bg-mist p-5">
                <ShieldCheck className="h-6 w-6 text-trust" />
                <h3 className="mt-3 font-black text-ink">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-graphite">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Vorher / Nachher" title="Vom zufaelligen Online-Auftritt zum steuerbaren Vertrauenssystem" align="center" />
        <div className="mt-10">
          <BeforeAfterGrid />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-xl border border-line bg-ink p-7 text-white shadow-soft md:grid-cols-[0.55fr_1.45fr] md:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-md bg-white/10">
            <Euro className="h-7 w-7 text-signal" />
          </div>
          <div>
            <h2 className="text-3xl font-black">Bereits ein zusaetzlicher qualifizierter Auftrag pro Monat kann das Paket wirtschaftlich rechtfertigen.</h2>
            <p className="mt-4 text-lg leading-8 text-white/82">{roiText}</p>
            <p className="mt-4 text-sm font-semibold leading-6 text-white/70">
              Keine Ranking-Garantie, keine Fake-Bewertungen, aber klare Hebel fuer Sichtbarkeit, Vertrauen und bessere Anfrage-Chancen.
            </p>
          </div>
        </div>
      </section>

      <PackagesShowcase compact />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Ablauf" title="Vom Check zur besseren Anfrage-Chance" align="center" />
        <div className="mt-10">
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="FAQ" title="Haeufige Fragen" align="center" />
          <div className="mt-8">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <section id="lead" className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <SectionTitle
          eyebrow="Sichtbarkeitscheck"
          title="Lassen Sie Ihren aktuellen Marktauftritt pruefen"
          text="Wir schauen auf Profilqualitaet, Bewertungen, Wettbewerber und Anfragepotenzial. Danach wissen Sie, wo Ihr groesster Hebel liegt."
        />
        <LeadForm context={context} />
      </section>
    </>
  );
}
