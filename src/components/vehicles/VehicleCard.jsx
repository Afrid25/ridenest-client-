import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { formatPrice } from "@/lib/format";

// Card e sobcheye boro jinis photo, tarpor price, tarpor location
export default function VehicleCard({ vehicle }) {
  return (
    <Link
      href={`/vehicles/${vehicle._id}`}
      className="group block overflow-hidden rounded-xl border bg-card outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-4/3 bg-muted">
        <Image
          src={vehicle.images[0]}
          alt={vehicle.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 text-sm font-semibold sm:text-base">{vehicle.title}</h3>
        <p className="text-base font-bold sm:text-lg">
          {formatPrice(vehicle.pricePerDay)}
          <span className="text-xs font-normal text-muted-foreground"> / day</span>
        </p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground sm:text-sm">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{vehicle.location}</span>
        </p>
      </div>
    </Link>
  );
}
