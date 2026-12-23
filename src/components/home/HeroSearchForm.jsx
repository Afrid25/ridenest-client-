import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Plain GET form: submit korle browser nijei /vehicles?search=...&category=... e jay, kono JavaScript lage na
export default function HeroSearchForm() {
  return (
    <form action="/vehicles" method="get" className="space-y-3 rounded-xl border bg-card p-4">
      <div className="space-y-1.5">
        <label htmlFor="hero-search" className="text-sm font-medium">
          What are you looking for?
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input id="hero-search" name="search" type="search" placeholder="Name, brand or location" className="h-10 pl-9" />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="hero-category" className="text-sm font-medium">
          Category
        </label>
        <select
          id="hero-category"
          name="category"
          defaultValue=""
          className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Cars and bikes</option>
          <option value="car">Cars</option>
          <option value="bike">Bikes</option>
        </select>
      </div>

      <Button type="submit" size="lg" className="h-10 w-full">
        Search vehicles
      </Button>
    </form>
  );
}
