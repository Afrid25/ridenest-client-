import Image from "next/image";
import StatusBadge from "@/components/shared/StatusBadge";
import HoldCountdown from "@/components/bookings/HoldCountdown";
import { rentalModeLabels } from "@/lib/data/rentalModes";
import { formatDateRange, formatPrice } from "@/lib/format";

// Booking er tothyo: photo, nam, tarikh, total, status. Customer ar owner duto list e ek-i
export default function BookingSummary({ booking, isCustomerView = false, children }) {
  const { vehicleSnapshot } = booking;
  // Customer ke "Paid" na boliye bujhiye bolbo ekhon owner er opekkha
  const statusLabel = isCustomerView && booking.status === "paid" ? "Paid, waiting for owner" : undefined;

  return (
    <div className="flex gap-3">
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src={vehicleSnapshot.image} alt="" fill sizes="112px" className="object-cover" />
      </div>
      <div className="min-w-0 space-y-1">
        <p className="truncate font-semibold">{vehicleSnapshot.title}</p>
        <p className="text-sm text-muted-foreground">
          {formatDateRange(booking.startDate, booking.endDate)} &middot; {booking.totalDays}{" "}
          {booking.totalDays === 1 ? "day" : "days"} &middot; {rentalModeLabels[booking.rentalMode]}
        </p>
        <p className="text-sm font-semibold">{formatPrice(booking.total)}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={booking.status} label={statusLabel} />
          <StatusBadge status={booking.paymentStatus} label={`Payment: ${booking.paymentStatus.replace("_", " ")}`} />
        </div>
        {booking.status === "pending" && <HoldCountdown holdExpiresAt={booking.holdExpiresAt} />}
        {children}
      </div>
    </div>
  );
}
