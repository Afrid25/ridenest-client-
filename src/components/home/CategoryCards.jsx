import Link from "next/link";
import { Bike, CarFront } from "lucide-react";

const categories = [
  { label: "Cars", text: "Sedans, SUVs and vans for family trips.", href: "/vehicles?category=car", Icon: CarFront },
  { label: "Bikes", text: "Motorcycles and scooters for the city.", href: "/vehicles?category=bike", Icon: Bike },
];

export default function CategoryCards() {
  return (
    <section aria-labelledby="categories-heading" className="mx-auto w-full max-w-6xl px-4 py-8">
      <h2 id="categories-heading" className="text-2xl font-bold">
        Browse by category
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {categories.map(({ label, text, href, Icon }) => (
          <li key={label}>
            <Link
              href={href}
              className="flex items-center gap-4 rounded-xl border bg-card p-4 outline-none hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-foreground text-white">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-semibold">{label}</span>
                <span className="block text-sm text-muted-foreground">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
