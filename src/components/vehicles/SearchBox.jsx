"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { buildQueryString } from "@/lib/vehicleQuery";

const SEARCH_DELAY_MS = 400;

// Search box. Prottek key chapar por na, 400ms thamle tobe URL change hoy
export default function SearchBox() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") ?? "";

  const [searchText, setSearchText] = useState(urlSearch);
  // Shesh kon value URL e pathiyechi. Eta diye bujhi URL ta baire theke (Clear filters, back button) bodleche kina
  const lastPushedSearch = useRef(urlSearch);

  useEffect(() => {
    if (searchText === lastPushedSearch.current) return;

    const timerId = setTimeout(() => {
      lastPushedSearch.current = searchText;
      const queryString = buildQueryString(searchParams, { search: searchText.trim() });
      router.replace(queryString ? `${pathname}?${queryString}` : pathname);
    }, SEARCH_DELAY_MS);

    // Notun key chaple purono timer bondho
    return () => clearTimeout(timerId);
  }, [searchText, searchParams, pathname, router]);

  useEffect(() => {
    if (urlSearch !== lastPushedSearch.current) {
      lastPushedSearch.current = urlSearch;
      setSearchText(urlSearch);
    }
  }, [urlSearch]);

  return (
    <div className="relative min-w-full flex-1 sm:min-w-0">
      <label htmlFor="vehicle-search" className="sr-only">
        Search vehicles
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      <Input
        id="vehicle-search"
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search by name, brand or location"
        className="h-10 bg-card pl-9"
      />
    </div>
  );
}
