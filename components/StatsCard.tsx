type StatsCardProps = {
  label: string;
  value: string;
  detail: string;
  trend?: string;
};

export function StatsCard({ label, value, detail, trend }: StatsCardProps) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-graphite">{label}</p>
        {trend && <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-trust">{trend}</span>}
      </div>
      <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-sm text-graphite">{detail}</p>
    </div>
  );
}
