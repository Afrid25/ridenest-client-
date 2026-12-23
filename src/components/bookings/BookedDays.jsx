import { groupDaysIntoRanges } from "@/lib/bookingDates";
import { formatDateRange } from "@/lib/format";

// Je din gulo already booked, range kore dekhai. Data parent theke ashe
export default function BookedDays({ days, status, onRetry }) {
  if (status === "loading") return <p className="text-xs text-muted-foreground">Checking booked days...</p>;

  if (status === "error") {
    return (
      <p className="text-xs text-muted-foreground">
        Could not load booked days.{" "}
        <button type="button" onClick={onRetry} className="underline">
          Try again
        </button>
      </p>
    );
  }

  if (days.length === 0) return <p className="text-xs text-muted-foreground">No upcoming bookings. All days are free.</p>;

  return (
    <div className="text-xs">
      <p className="font-medium">Already booked</p>
      <ul className="mt-1 flex flex-wrap gap-1.5">
        {groupDaysIntoRanges(days).map(([start, end]) => (
          <li key={start} className="rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
            {formatDateRange(start, end)}
          </li>
        ))}
      </ul>
    </div>
  );
}
