type Step = {
  title: string;
  text: string;
};

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <div key={step.title} className="rounded-lg border border-line bg-white p-5 shadow-card">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-trust text-sm font-black text-white">
            {index + 1}
          </span>
          <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-6 text-graphite">{step.text}</p>
        </div>
      ))}
    </div>
  );
}
