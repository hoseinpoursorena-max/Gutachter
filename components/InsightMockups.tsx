import { AlertTriangle, BarChart3, CheckCircle2, FileText, Star, TrendingUp } from "lucide-react";
import { CTAButton } from "./CTAButton";

type CheckMetric = {
  label: string;
  value: string;
  icon?: typeof TrendingUp;
  tone?: string;
};

export function VisibilitySystemMockup() {
  const metrics = [
    ["Sichtbarkeits-Score", "74/100", "lokale Basis"],
    ["Wettbewerberdruck", "hoch", "3 staerker"],
    ["Bewertungsprofil", "ausbaufaehig", "Vertrauen"],
    ["Anfragewege", "3 konkrete Hebel", "Kontakt"],
  ];

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-trust">Anfrage-Chancen Check</p>
          <h2 className="mt-1 text-2xl font-black text-ink">Wo gehen Chancen verloren?</h2>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-signal">
          <BarChart3 className="h-6 w-6" />
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {metrics.map(([label, value, detail]) => (
          <div key={label} className="rounded-lg bg-mist p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-graphite">{label}</p>
            <p className="mt-2 text-2xl font-black text-ink">{value}</p>
            <p className="mt-1 text-xs font-bold text-trust">{detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-lg bg-ink p-4 text-white">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-white/75">Ergebnis</span>
          <FileText className="h-5 w-5 text-signal" />
        </div>
        <p className="mt-3 text-xl font-black">Wo Sie heute Anfragen verlieren, zeigen wir im Check.</p>
      </div>
    </div>
  );
}

export function MarketCheckCard({
  title = "KFZ-Anfrage Check",
  subtitle = "Wie stark wirkt Ihr Buero online?",
  strip = "Wir zeigen, welche Hebel zuerst verbessert werden sollten.",
  rows,
}: {
  title?: string;
  subtitle?: string;
  strip?: string;
  rows?: CheckMetric[];
}) {
  const defaultRows = [
    { label: "Ihr Sichtbarkeits-Score", value: "74/100", icon: TrendingUp, tone: "text-trust" },
    { label: "Wettbewerber A", value: "staerker bei Google", icon: AlertTriangle, tone: "text-signal" },
    { label: "Bewertungen", value: "Potenzial vorhanden", icon: Star, tone: "text-signal" },
    { label: "Anfrage-Chance", value: "ausbaufaehig", icon: CheckCircle2, tone: "text-trust" },
  ];
  const metrics = rows ?? defaultRows;

  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
      <p className="text-sm font-black uppercase tracking-[0.16em] text-trust">{title}</p>
      <h2 className="mt-3 text-2xl font-black text-ink">{subtitle}</h2>
      <div className="mt-6 grid gap-3">
        {metrics.map((row) => {
          const Icon = row.icon ?? TrendingUp;
          return (
            <div key={row.label} className="flex items-center justify-between gap-4 rounded-lg bg-mist p-4">
              <div className="flex items-center gap-3">
                <Icon className={`h-5 w-5 ${row.tone ?? "text-trust"}`} />
                <span className="text-sm font-bold text-ink">{row.label}</span>
              </div>
              <span className="text-right text-sm font-black text-graphite">{row.value}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-5 rounded-lg bg-ink p-4 text-sm font-bold leading-6 text-white">
        {strip}
      </div>
      <CTAButton href="#lead" className="mt-6 w-full">Kostenlos pruefen lassen</CTAButton>
    </div>
  );
}

export function BeforeAfterGrid() {
  const before = ["Unklare Sichtbarkeit", "Wenige Bewertungen", "Kein systematischer Prozess", "Abhaengigkeit von Zufall und Empfehlungen"];
  const after = ["Professioneller Auftritt", "Sauberer Bewertungsprozess", "Bessere Vertrauenssignale", "Klarere Anfragewege", "Monatliches Monitoring"];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-line bg-white p-6 shadow-card">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-signal">Vorher</p>
        <div className="mt-5 grid gap-3">
          {before.map((item) => <p key={item} className="rounded-md bg-mist p-4 text-sm font-bold text-graphite">{item}</p>)}
        </div>
      </div>
      <div className="rounded-xl border border-trust bg-white p-6 shadow-card">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-trust">Nachher</p>
        <div className="mt-5 grid gap-3">
          {after.map((item) => (
            <p key={item} className="flex items-center gap-3 rounded-md bg-emerald-50 p-4 text-sm font-bold text-ink">
              <CheckCircle2 className="h-4 w-4 text-trust" />
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
