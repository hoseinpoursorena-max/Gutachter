import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function CTAButton({ href, children, variant = "primary", className = "" }: CTAButtonProps) {
  const styles = {
    primary: "bg-trust text-white hover:bg-[#0b5f59] shadow-[0_14px_34px_rgba(15,118,110,0.24)]",
    secondary: "bg-white text-ink ring-1 ring-line hover:bg-mist shadow-sm",
    ghost: "bg-transparent text-ink hover:bg-white/70",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold transition ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
