import { CheckCircle2 } from "lucide-react";

export function TrustBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-graphite shadow-sm">
      <CheckCircle2 className="h-4 w-4 text-trust" />
      {children}
    </span>
  );
}
