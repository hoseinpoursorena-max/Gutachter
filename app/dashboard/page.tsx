import { AlertTriangle, CalendarDays, CheckCircle2, Circle, Star, Target, TrendingUp } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { DashboardCard } from "@/components/DashboardCard";
import { StatsCard } from "@/components/StatsCard";
import { dashboardMetrics } from "@/data/mockData";

const tasks = [
  "5 Kunden um echte Bewertungen bitten",
  "Neue Projektfotos ins Profil aufnehmen",
  "Google Business Beschreibung schaerfen",
  "Auf die neueste Bewertung antworten",
];

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-trust">Demoansicht fuer zahlende Gutachterkunden</p>
          <h1 className="mt-3 text-4xl font-black text-ink">Rhein-Ruhr KFZ Gutachten</h1>
          <p className="mt-3 max-w-2xl text-graphite">So koennte ein Kunde monatlich sehen, welche Signale besser werden, wo Wettbewerber staerker sind und welche naechsten Aufgaben Prioritaet haben.</p>
        </div>
        <CTAButton href="/pakete" variant="secondary">Upgrade pruefen</CTAButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.cards.map((card) => <StatsCard key={card.label} {...card} />)}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <DashboardCard title="Reputation Overview">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md bg-mist p-4">
              <Star className="h-5 w-5 fill-signal text-signal" />
              <p className="mt-3 text-2xl font-black text-ink">4.9</p>
              <p className="text-sm text-graphite">Durchschnitt</p>
            </div>
            <div className="rounded-md bg-mist p-4">
              <TrendingUp className="h-5 w-5 text-trust" />
              <p className="mt-3 text-2xl font-black text-ink">6</p>
              <p className="text-sm text-graphite">Neue Bewertungen</p>
            </div>
            <div className="rounded-md bg-mist p-4">
              <Circle className="h-5 w-5 text-signal" />
              <p className="mt-3 text-2xl font-black text-ink">1</p>
              <p className="text-sm text-graphite">Alert offen</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Wettbewerbervergleich">
          <div className="grid gap-4">
            {[
              ["Ihr Profil", 74, "Premium Profil, starke Bewertungen"],
              ["Lokaler Wettbewerber A", 82, "Staerker bei Google Business"],
              ["Lokaler Wettbewerber B", 61, "Viele Bewertungen, schwaches Profil"],
            ].map(([name, score, detail]) => (
              <div key={name} className="rounded-md bg-mist p-4">
                <div className="grid grid-cols-[1fr_70px] items-center gap-4">
                  <div>
                    <p className="font-bold text-ink">{name}</p>
                    <p className="text-sm text-graphite">{detail}</p>
                  </div>
                  <p className="text-right text-2xl font-black text-trust">{score}</p>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white">
                  <div className="h-2 rounded-full bg-trust" style={{ width: `${score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Monatliche Empfehlung">
          <div className="rounded-lg bg-ink p-5 text-white">
            <Target className="h-6 w-6 text-signal" />
            <h3 className="mt-4 text-xl font-black">Bewertungsprozess diese Woche aktivieren</h3>
            <p className="mt-3 text-sm leading-6 text-white/75">Ihr Profil hat gute Sichtbarkeit, aber Wettbewerber A wirkt mit neueren Bewertungen vertrauensstaerker. Naechster Hebel: 5 echte Kunden sauber um Feedback bitten.</p>
          </div>
        </DashboardCard>

        <DashboardCard title="Review Alerts">
          <div className="grid gap-3">
            {[
              ["Neue 5-Sterne-Bewertung", "Antwort vorbereiten", "positiv"],
              ["1 kritische Bewertung beobachtet", "Sachlich reagieren", "alert"],
              ["Bewertungsfrequenz", "Seit 18 Tagen keine neue Bewertung", "neutral"],
            ].map(([title, detail, type]) => (
              <div key={title} className="flex items-start gap-3 rounded-md bg-mist p-4">
                {type === "alert" ? <AlertTriangle className="mt-0.5 h-5 w-5 text-signal" /> : <Star className="mt-0.5 h-5 w-5 text-trust" />}
                <div>
                  <p className="font-bold text-ink">{title}</p>
                  <p className="text-sm text-graphite">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Anfrageuebersicht">
          <div className="grid gap-3">
            {dashboardMetrics.inquiries.map((inquiry) => (
              <div key={`${inquiry.name}-${inquiry.topic}`} className="grid gap-2 rounded-md border border-line p-4 sm:grid-cols-[1fr_140px] sm:items-center">
                <div>
                  <p className="font-bold text-ink">{inquiry.name} · {inquiry.topic}</p>
                  <p className="text-sm text-graphite">{inquiry.city}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-center text-xs font-bold text-trust">{inquiry.status}</span>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Next best actions">
          <div className="grid gap-3">
            {tasks.map((task, index) => (
              <div key={task} className="flex items-center gap-3 rounded-md bg-mist p-4">
                {index === 0 ? <CheckCircle2 className="h-5 w-5 text-trust" /> : <Circle className="h-5 w-5 text-graphite" />}
                <span className="text-sm font-semibold text-ink">{task}</span>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      <div className="mt-8 rounded-lg border border-line bg-white p-6 shadow-card">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-trust">Paketstatus</p>
            <h2 className="mt-2 text-2xl font-black text-ink">Growth Paket aktiv</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-graphite"><CalendarDays className="h-4 w-4 text-trust" />Verlaengerung am 01.09.2026</p>
          </div>
          <CTAButton href="/pakete">Local Authority ansehen</CTAButton>
        </div>
      </div>
    </section>
  );
}
