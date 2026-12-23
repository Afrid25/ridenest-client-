"use client";

import { useState } from "react";
import Link from "next/link";
import BookingSummary from "@/components/bookings/BookingSummary";
import CustomerBookingActions from "@/components/bookings/CustomerBookingActions";
import ListState from "@/components/shared/ListState";
import PageControls from "@/components/shared/PageControls";
import useApiData from "@/lib/useApiData";

const PAGE_SIZE = 10;

export default function CustomerBookingList() {
  const [page, setPage] = useState(1);
  const { data: bookings, meta, status, errorMessage, reload } = useApiData(
    `/bookings/mine?page=${page}&limit=${PAGE_SIZE}`,
    []
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My bookings</h1>

      <ListState
        status={status}
        errorMessage={errorMessage}
        onRetry={reload}
        isEmpty={bookings.length === 0}
        emptyTitle="No bookings yet"
        emptyText="When you book a vehicle it will show up here."
        emptyAction={{ href: "/vehicles", label: "Browse vehicles" }}
      >
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li key={booking._id} className="rounded-xl border bg-card p-3">
              <BookingSummary booking={booking} isCustomerView>
                <Link href={`/dashboard/customer/bookings/${booking._id}`} className="text-sm font-medium underline">
                  View details
                </Link>
                <CustomerBookingActions booking={booking} onChanged={reload} />
              </BookingSummary>
            </li>
          ))}
        </ul>
        <PageControls meta={meta} onPageChange={setPage} />
      </ListState>
    </div>
  );
}
