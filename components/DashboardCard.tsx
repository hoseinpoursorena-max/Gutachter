type DashboardCardProps = {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
};

export function DashboardCard({ title, children, action }: DashboardCardProps) {
  return (
    <section className="rounded-lg border border-line bg-white p-6 shadow-card">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
