"use client";

import { useState } from "react";
import BookingSummary from "@/components/bookings/BookingSummary";
import OwnerRequestActions from "@/components/bookings/OwnerRequestActions";
import ListState from "@/components/shared/ListState";
import PageControls from "@/components/shared/PageControls";
import useApiData from "@/lib/useApiData";

const PAGE_SIZE = 10;

export default function OwnerRequestList() {
  const [page, setPage] = useState(1);
  const { data: bookings, meta, status, errorMessage, reload } = useApiData(
    `/bookings/requests?page=${page}&limit=${PAGE_SIZE}`,
    []
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Booking requests</h1>

      <ListState
        status={status}
        errorMessage={errorMessage}
        onRetry={reload}
        isEmpty={bookings.length === 0}
        emptyTitle="No requests yet"
        emptyText="Paid bookings for your vehicles will show up here."
        emptyAction={{ href: "/dashboard/owner/vehicles", label: "View my vehicles" }}
      >
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li key={booking._id} className="rounded-xl border bg-card p-3">
              <BookingSummary booking={booking}>
                {/* Server customer er nam ar email dey (BOOKING_API.md) */}
                {booking.customer && (
                  <p className="break-all text-sm text-muted-foreground">
                    {booking.customer.name} ({booking.customer.email})
                  </p>
                )}
                <OwnerRequestActions booking={booking} onChanged={reload} />
              </BookingSummary>
            </li>
          ))}
        </ul>
        <PageControls meta={meta} onPageChange={setPage} />
      </ListState>
    </div>
  );
}
