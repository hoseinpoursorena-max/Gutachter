type FAQItem = {
  question: string;
  answer: string;
};

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <details key={item.question} className="group rounded-lg border border-line bg-white p-5 shadow-card">
          <summary className="cursor-pointer list-none text-base font-bold text-ink">
            <span className="flex items-center justify-between gap-4">
              {item.question}
              <span className="text-xl text-trust group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-6 text-graphite">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
