"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildQueryString } from "@/lib/vehicleQuery";
import { cn } from "@/lib/utils";

const categoryOptions = [
  { value: "", label: "All" },
  { value: "car", label: "Cars" },
  { value: "bike", label: "Bikes" },
];

// Category ar price filter. Desktop sidebar ar mobile sheet duto jaygay ei ek-i component
export default function FilterFields({ idPrefix }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") ?? "";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";

  const updateFilters = (changes) => {
    const queryString = buildQueryString(searchParams, changes);
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  // Price Apply button e ba Enter e lagi. Prottek digit e URL bodlale input lafay
  const handlePriceSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateFilters({
      minPrice: String(formData.get("minPrice") ?? "").trim(),
      maxPrice: String(formData.get("maxPrice") ?? "").trim(),
    });
  };

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Category</legend>
        <div className="flex gap-2">
          {categoryOptions.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={currentCategory === option.value}
              onClick={() => updateFilters({ category: option.value })}
              className={cn(
                "h-9 flex-1 rounded-lg border bg-card text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary",
                currentCategory === option.value ? "border-primary ring-1 ring-primary" : "hover:bg-muted"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* key bodlale (Clear filters e) uncontrolled input nutun defaultValue pay */}
      <form key={`${minPrice}-${maxPrice}`} onSubmit={handlePriceSubmit} className="space-y-2">
        <p className="text-sm font-semibold">Price per day (BDT)</p>
        <div className="flex items-center gap-2">
          <label htmlFor={`${idPrefix}-min`} className="sr-only">
            Minimum price
          </label>
          <Input id={`${idPrefix}-min`} name="minPrice" type="number" min="0" inputMode="numeric" placeholder="Min" defaultValue={minPrice} className="h-10 bg-card" />
          <span aria-hidden="true">-</span>
          <label htmlFor={`${idPrefix}-max`} className="sr-only">
            Maximum price
          </label>
          <Input id={`${idPrefix}-max`} name="maxPrice" type="number" min="0" inputMode="numeric" placeholder="Max" defaultValue={maxPrice} className="h-10 bg-card" />
        </div>
        <Button type="submit" variant="outline" size="lg" className="h-9 w-full">
          Apply price
        </Button>
      </form>

      <Link href="/vehicles" className="inline-block rounded-sm text-sm font-medium underline outline-none focus-visible:ring-2 focus-visible:ring-primary">
        Clear filters
      </Link>
    </div>
  );
}
