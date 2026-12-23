import { benefits } from "@/lib/data/homeContent";

export default function WhyRideNest() {
  return (
    <section aria-labelledby="why-heading" className="mx-auto w-full max-w-6xl px-4 py-8">
      <h2 id="why-heading" className="text-2xl font-bold">
        Why RideNest
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="rounded-xl border bg-card p-4">
            <h3 className="font-semibold">{benefit.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{benefit.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
