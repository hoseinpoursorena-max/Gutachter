import Link from "next/link";
import { CheckCircle2, Eye, MapPin, RadioTower, Star } from "lucide-react";
import type { GutachterProfile } from "@/data/mockData";

export function ProfileCard({ profile }: { profile: GutachterProfile }) {
  return (
    <article className="rounded-xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-1 text-xs font-bold text-signal">
          <Eye className="h-3.5 w-3.5" />
          Demo-Profil
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-trust">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Verifiziertes Profil
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-xs font-bold text-graphite">
          <RadioTower className="h-3.5 w-3.5 text-trust" />
          Regionale Sichtbarkeit
        </span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-trust">{profile.category}</p>
          <h3 className="mt-1 text-xl font-bold text-ink">{profile.name}</h3>
        </div>
        <div className="flex min-w-fit items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-sm font-bold text-ink">
          <Star className="h-4 w-4 fill-signal text-signal" />
          {profile.rating}
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm font-medium text-graphite">
        <MapPin className="h-4 w-4 text-trust" />
        {profile.city} · {profile.reviews} Bewertungen
      </p>
      <p className="mt-4 min-h-20 text-sm leading-6 text-graphite">{profile.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {profile.services.slice(0, 3).map((service) => (
          <span key={service} className="rounded-full border border-line bg-mist px-2.5 py-1 text-xs font-semibold text-graphite">{service}</span>
        ))}
      </div>
      <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-xs font-bold leading-5 text-trust">
        Premium-Profil Beispiel: Leistungen, Vertrauen, Region und Anfrageweg in einer klaren Seite.
      </p>
      <Link
        href={`/portal/${profile.slug}`}
        className="mt-5 inline-flex w-full justify-center rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-graphite"
      >
        Profil ansehen
      </Link>
    </article>
  );
}
