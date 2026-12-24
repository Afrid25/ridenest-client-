"use client";

import { useState } from "react";
import BookingSummary from "@/components/bookings/BookingSummary";
import FilterSelect from "@/components/shared/FilterSelect";
import ListState from "@/components/shared/ListState";
import PageControls from "@/components/shared/PageControls";
import { buildQuery } from "@/lib/buildQuery";
import useApiData from "@/lib/useApiData";

const PAGE_SIZE = 10;
const statusOptions = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "approved", label: "Approved" },
  { value: "completed", label: "Completed" },
  { value: "rejected", label: "Rejected" },
  { value: "cancelled", label: "Cancelled" },
  { value: "expired", label: "Expired" },
];

// Admin shob booking shudhu dekhe, kono button nai (approve owner er kaj)
export default function AdminBookingList() {
  const [filters, setFilters] = useState({ status: "", page: 1 });
  const { data: bookings, meta, status, errorMessage, reload } = useApiData(
    `/admin/bookings${buildQuery({ ...filters, limit: PAGE_SIZE })}`,
    []
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Bookings</h1>
      <div className="max-w-xs">
        <FilterSelect
          id="booking-status-filter"
          label="Status"
          value={filters.status}
          options={statusOptions}
          onChange={(value) => setFilters({ status: value, page: 1 })}
        />
      </div>

      <ListState
        status={status}
        errorMessage={errorMessage}
        onRetry={reload}
        isEmpty={bookings.length === 0}
        emptyTitle="No bookings found"
        emptyText="Try a different status."
      >
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li key={booking._id} className="rounded-xl border bg-card p-3">
              <BookingSummary booking={booking}>
                {booking.customer && (
                  <p className="break-all text-sm text-muted-foreground">
                    {booking.customer.name} ({booking.customer.email})
                  </p>
                )}
              </BookingSummary>
            </li>
          ))}
        </ul>
        <PageControls meta={meta} onPageChange={(page) => setFilters((previous) => ({ ...previous, page }))} />
      </ListState>
    </div>
  );
}
