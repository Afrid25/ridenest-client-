import { Suspense } from "react";
import SearchBox from "@/components/vehicles/SearchBox";
import SortSelect from "@/components/vehicles/SortSelect";
import MobileFilters from "@/components/vehicles/MobileFilters";
import FilterFields from "@/components/vehicles/FilterFields";
import VehicleResults from "@/components/vehicles/VehicleResults";
import VehicleGridSkeleton from "@/components/vehicles/VehicleGridSkeleton";
import { toSearchParams } from "@/lib/vehicleQuery";

export const metadata = { title: "Vehicles" };

export default async function VehiclesPage({ searchParams }) {
  const params = await searchParams;
  // Filter bodlale key bodlay, tai Suspense abar skeleton dekhay
  const resultsKey = toSearchParams(params).toString();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
      <h1 className="text-2xl font-bold">Vehicles</h1>

      {/* useSearchParams use kora component gulo Suspense e na rakhle production build fail kore */}
      <Suspense fallback={<div className="mt-4 h-10" />}>
        <div className="mt-4 flex flex-wrap gap-2">
          <SearchBox />
          <SortSelect />
          <MobileFilters />
        </div>
      </Suspense>

      <div className="mt-6 md:grid md:grid-cols-[16rem_1fr] md:gap-8">
        <aside aria-label="Filters" className="hidden md:block">
          <Suspense fallback={null}>
            <FilterFields idPrefix="desktop" />
          </Suspense>
        </aside>
        <section aria-label="Vehicle list">
          <Suspense key={resultsKey} fallback={<VehicleGridSkeleton />}>
            <VehicleResults params={params} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
