import { Check } from "lucide-react";
import type { PackageTier } from "@/data/mockData";
import { CTAButton } from "./CTAButton";

export function PackageCard({ tier }: { tier: PackageTier }) {
  return (
    <article className={`relative flex h-full flex-col overflow-hidden rounded-xl border bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft ${tier.featured ? "border-trust ring-2 ring-trust/10" : "border-line"}`}>
      {tier.featured && (
        <span className="mb-4 inline-flex w-fit rounded-full bg-trust px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-white">
        Empfohlen fuer aktive Gutachterbueros
        </span>
      )}
      <h3 className="text-2xl font-bold text-ink">{tier.name}</h3>
      {tier.featured && <p className="mt-2 text-sm font-bold text-trust">Best value fuer aktive Gutachterbueros</p>}
      <p className="mt-3 min-h-16 text-sm leading-6 text-graphite">{tier.description}</p>
      <div className="mt-6 grid gap-2 rounded-lg border border-line bg-mist p-5">
        <p className="text-sm text-graphite">Setup</p>
        <p className="text-3xl font-black text-ink">{tier.setup}</p>
        <p className="mt-2 text-sm text-graphite">Monatlich</p>
        <p className="text-3xl font-black text-ink">{tier.monthly}</p>
        <p className="text-sm font-semibold text-trust">{tier.term}</p>
      </div>
      <ul className="mt-6 grid flex-1 gap-3">
        {tier.includes.map((item) => (
          <li key={item.title} className="flex gap-3 text-sm leading-6 text-graphite">
            <Check className="mt-1 h-4 w-4 min-w-4 text-trust" />
            <span>
              <span className="block font-black text-ink">{item.title}</span>
              {item.text && <span className="mt-0.5 block text-xs font-semibold leading-5 text-graphite">{item.text}</span>}
            </span>
          </li>
        ))}
      </ul>
      <CTAButton href="/sichtbarkeitscheck" className="mt-7 w-full">
        Paket anfragen
      </CTAButton>
    </article>
  );
}
