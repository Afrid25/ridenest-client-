import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

// Ekta vehicle er row. Shudhu dekhay, kaj parent (OwnerVehicleList) kore
export default function OwnerVehicleRow({ vehicle, isBusy, onToggleStatus, onDelete }) {
  const isPublished = vehicle.status === "published";

  return (
    <li className="flex flex-col gap-3 rounded-xl border bg-card p-3 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Image src={vehicle.images[0]} alt="" fill sizes="96px" className="object-cover" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold">{vehicle.title}</p>
          <p className="text-sm text-muted-foreground">
            {formatPrice(vehicle.pricePerDay)} / day &middot; {vehicle.location}
          </p>
          {/* Status shob somoy shabdo diye dekhai, shudhu rong na */}
          <p className="mt-1 inline-block rounded-full border px-2 py-0.5 text-xs font-medium">
            {isPublished ? "Published" : "Hidden"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          href={`/dashboard/owner/vehicles/${vehicle._id}/edit`}
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Edit
        </Link>
        <Button type="button" variant="outline" size="lg" disabled={isBusy} onClick={() => onToggleStatus(vehicle)}>
          {isPublished ? "Hide" : "Publish"}
        </Button>
        <Button type="button" variant="outline" size="lg" className="text-destructive" onClick={() => onDelete(vehicle)}>
          Delete
        </Button>
      </div>
    </li>
  );
}
