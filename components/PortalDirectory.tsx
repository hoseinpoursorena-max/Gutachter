"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { categoryOptions, cityOptions, profiles } from "@/data/mockData";
import { ProfileCard } from "./ProfileCard";

export function PortalDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Alle");
  const [city, setCity] = useState("Alle");

  const filtered = useMemo(() => {
    return profiles.filter((profile) => {
      const matchesQuery = `${profile.name} ${profile.description} ${profile.city}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "Alle" || profile.category === category;
      const matchesCity = city === "Alle" || profile.city === city;
      return matchesQuery && matchesCategory && matchesCity;
    });
  }, [query, category, city]);

  return (
    <>
      <div className="rounded-lg border border-line bg-white p-4 shadow-card">
        <div className="grid gap-4 lg:grid-cols-[1fr_220px_180px]">
          <label className="relative">
            <Search className="absolute left-3 top-3.5 h-5 w-5 text-graphite" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, Stadt oder Leistung suchen"
              className="w-full rounded-md border border-line py-3 pl-10 pr-3 outline-none focus:border-trust"
            />
          </label>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-md border border-line px-3 py-3 outline-none focus:border-trust">
            <option>Alle</option>
            {categoryOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
          <select value={city} onChange={(event) => setCity(event.target.value)} className="rounded-md border border-line px-3 py-3 outline-none focus:border-trust">
            <option>Alle</option>
            {cityOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((profile) => <ProfileCard key={profile.slug} profile={profile} />)}
      </div>
      {filtered.length === 0 && (
        <div className="mt-8 rounded-lg border border-line bg-white p-8 text-center shadow-card">
          <p className="font-semibold text-ink">Keine Profile gefunden.</p>
          <p className="mt-2 text-sm text-graphite">Passen Sie Suchbegriff oder Filter an.</p>
        </div>
      )}
    </>
  );
}
