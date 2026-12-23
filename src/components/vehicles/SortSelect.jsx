"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildQueryString } from "@/lib/vehicleQuery";

const sortOptions = [
  { value: "latest", label: "Latest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
];

export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") ?? "latest";

  // "latest" default, tai URL e rakhi na
  const handleChange = (event) => {
    const value = event.target.value === "latest" ? "" : event.target.value;
    const queryString = buildQueryString(searchParams, { sort: value });
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  return (
    <div>
      <label htmlFor="vehicle-sort" className="sr-only">
        Sort vehicles
      </label>
      <select
        id="vehicle-sort"
        value={currentSort}
        onChange={handleChange}
        className="h-10 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
