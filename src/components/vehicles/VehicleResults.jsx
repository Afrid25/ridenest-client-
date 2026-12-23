import VehicleCard from "@/components/vehicles/VehicleCard";
import NoResults from "@/components/vehicles/NoResults";
import Pagination from "@/components/vehicles/Pagination";
import { getVehicles } from "@/lib/vehicles";
import { toSearchParams } from "@/lib/vehicleQuery";

// Data ane, tarpor grid dekhay. Error hole error.js dekhabe
export default async function VehicleResults({ params }) {
  const { data, meta } = await getVehicles(params);

  if (data.length === 0) return <NoResults />;

  return (
    <>
      <p className="mb-3 text-sm text-muted-foreground">
        {meta.total} {meta.total === 1 ? "vehicle" : "vehicles"} found
      </p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
        {data.map((vehicle) => (
          <li key={vehicle._id}>
            <VehicleCard vehicle={vehicle} />
          </li>
        ))}
      </ul>
      <Pagination meta={meta} currentParams={toSearchParams(params)} />
    </>
  );
}
