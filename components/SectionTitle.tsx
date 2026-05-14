type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionTitle({ eyebrow, title, text, align = "left" }: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-trust">{eyebrow}</p>}
      <h2 className="text-3xl font-black leading-tight text-ink md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-8 text-graphite">{text}</p>}
    </div>
  );
}
