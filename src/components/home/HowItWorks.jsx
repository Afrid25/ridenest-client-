import { howItWorksSteps } from "@/lib/data/homeContent";

// id="how-it-works" navbar er "/#how-it-works" link er jonno
export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20 mx-auto w-full max-w-6xl px-4 py-8">
      <h2 id="how-heading" className="text-2xl font-bold">
        How it works
      </h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {howItWorksSteps.map((step, index) => (
          <li key={step.title} className="rounded-xl border bg-card p-4">
            <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-sm font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-3 font-semibold">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
