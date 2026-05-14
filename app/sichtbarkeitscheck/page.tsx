import { BarChart3, CheckCircle2, Search, ShieldCheck, Star, Target } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { SectionTitle } from "@/components/SectionTitle";
import { TrustBadge } from "@/components/TrustBadge";

const checks = [
  { title: "Online Sichtbarkeit", text: "Wo stehen Sie im Vergleich zu Wettbewerbern?", icon: Search },
  { title: "Bewertungsprofil", text: "Sind Ihre Bewertungen ein Vorteil oder eine Schwaeche?", icon: Star },
  { title: "Wettbewerbssituation", text: "Welche Bueros wirken online staerker als Sie?", icon: BarChart3 },
  { title: "Profilqualitaet", text: "Wirkt Ihr Profil vertrauensstark genug?", icon: ShieldCheck },
  { title: "Anfragepotenzial", text: "Welche Massnahmen bringen zuerst Wirkung?", icon: Target },
];

export default function SichtbarkeitscheckPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:py-24 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-trust">Kostenlose Analyse</p>
            <h1 className="mt-5 text-4xl font-black leading-tight text-ink md:text-6xl">Finden Sie heraus, wo Ihr Buero online Anfrage-Chancen verliert.</h1>
            <p className="mt-6 text-lg leading-8 text-graphite">
              Wir pruefen Sichtbarkeit, Bewertungen, Wettbewerber und Anfragewege - und zeigen Ihnen, welche Hebel zuerst verbessert werden sollten.
            </p>
            <p className="mt-5 rounded-lg border border-line bg-mist p-4 text-sm font-bold leading-6 text-ink">
              Der Check ist kostenlos, unverbindlich und ohne Verkaufsdruck. Wenn kein klares Potenzial sichtbar ist, sagen wir das offen.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TrustBadge>Kostenlos</TrustBadge>
              <TrustBadge>Keine Verpflichtung</TrustBadge>
              <TrustBadge>Keine Fake-Bewertungen</TrustBadge>
              <TrustBadge>Werbebudget separat</TrustBadge>
            </div>
          </div>
          <LeadForm context="Sichtbarkeitscheck" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Was Sie bekommen" title="Eine klare Ersteinschaetzung statt allgemeiner Marketing-Floskeln" align="center" />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            "Wo stehen Sie im Vergleich zu Wettbewerbern?",
            "Wirkt Ihr Profil vertrauensstark genug?",
            "Sind Ihre Bewertungen ein Vorteil oder eine Schwaeche?",
            "Finden Interessenten schnell den richtigen Kontaktweg?",
            "Welche Massnahmen bringen zuerst Wirkung?",
          ].map((item) => (
            <div key={item} className="rounded-xl border border-line bg-white p-5 shadow-card">
              <CheckCircle2 className="h-6 w-6 text-trust" />
              <p className="mt-4 text-sm font-bold leading-6 text-ink">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Wir pruefen" title="Fuenf Blickwinkel auf Ihren digitalen Marktauftritt" align="center" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {checks.map((check) => {
            const Icon = check.icon;
            return (
              <article key={check.title} className="rounded-lg border border-line bg-white p-5 shadow-card">
                <Icon className="h-7 w-7 text-trust" />
                <h2 className="mt-5 text-lg font-bold text-ink">{check.title}</h2>
                <p className="mt-3 text-sm leading-6 text-graphite">{check.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
