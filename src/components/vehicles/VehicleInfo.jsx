import { MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { rentalModeLabels } from "@/lib/data/rentalModes";

const detailLabelClass = "text-xs text-muted-foreground";

// Gari r nam, price, ar chhoto chhoto tothyo. Booking form alada component e
export default function VehicleInfo({ vehicle }) {
  const categoryLabel = vehicle.category === "car" ? "Car" : "Bike";
  const modeNames = vehicle.rentalModes.map((mode) => rentalModeLabels[mode]).join(", ");

  const details = [
    { label: "Category", value: categoryLabel },
    { label: "Brand", value: vehicle.brand },
    { label: "Year", value: vehicle.year },
    { label: "Rental mode", value: modeNames },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{vehicle.title}</h1>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" />
          {vehicle.location}
        </p>
      </div>

      <p className="text-2xl font-bold">
        {formatPrice(vehicle.pricePerDay)}
        <span className="text-sm font-normal text-muted-foreground"> / day</span>
      </p>

      <dl className="grid grid-cols-2 gap-3 rounded-xl border bg-card p-4">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className={detailLabelClass}>{detail.label}</dt>
            <dd className="text-sm font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-sm leading-relaxed text-muted-foreground">{vehicle.description}</p>
    </div>
  );
}
