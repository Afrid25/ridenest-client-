import Link from "next/link";
import StatusBadge from "@/components/shared/StatusBadge";
import { formatDateRange, formatPrice } from "@/lib/format";

// Customer er shesh kichu booking. Prottek row details page e jay
export default function RecentBookings({ bookings }) {
  return (
    <section aria-label="Recent bookings" className="rounded-xl border bg-card p-4">
      <h2 className="text-lg font-semibold">Recent bookings</h2>
      {bookings.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">You have no bookings yet.</p>
      ) : (
        <ul className="mt-3 divide-y">
          {bookings.map((booking) => (
            <li key={booking._id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div>
                <Link href={`/dashboard/customer/bookings/${booking._id}`} className="font-semibold underline">
                  {booking.vehicleSnapshot?.title ?? "Vehicle"}
                </Link>
                <p className="text-sm text-muted-foreground">
                  {formatDateRange(booking.startDate, booking.endDate)} · {formatPrice(booking.total)}
                </p>
              </div>
              <StatusBadge status={booking.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
