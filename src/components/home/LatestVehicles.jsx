import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import VehicleCard from "@/components/vehicles/VehicleCard";

// vehicles: page theke ashe. hasError hole API fail korechhe, khali hole ekhono kono gari nai
export default function LatestVehicles({ vehicles, hasError }) {
  const renderBody = () => {
    if (hasError) {
      return <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">Could not load vehicles right now. Please try again later.</p>;
    }
    if (vehicles.length === 0) {
      return <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">No vehicles have been listed yet.</p>;
    }
    return (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {vehicles.map((vehicle) => (
          <li key={vehicle._id}>
            <VehicleCard vehicle={vehicle} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section aria-labelledby="latest-heading" className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex items-center justify-between gap-3">
        <h2 id="latest-heading" className="text-2xl font-bold">
          Latest vehicles
        </h2>
        <Link href="/vehicles" className={buttonVariants({ variant: "outline", size: "lg" })}>
          View all
        </Link>
      </div>
      <div className="mt-4">{renderBody()}</div>
    </section>
  );
}
