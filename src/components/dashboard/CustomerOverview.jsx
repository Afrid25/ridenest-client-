"use client";

import RecentBookings from "@/components/dashboard/RecentBookings";
import StatGrid from "@/components/dashboard/StatGrid";
import ListState from "@/components/shared/ListState";
import { formatPrice } from "@/lib/format";
import useApiData from "@/lib/useApiData";

// STATS.md: total, upcoming, completed, total spent + 5 ta shesh booking
export default function CustomerOverview() {
  const { data: stats, status, errorMessage, reload } = useApiData("/dashboard/stats");

  const cards = stats && [
    { label: "Total bookings", value: stats.totalBookings },
    { label: "Upcoming", value: stats.upcoming },
    { label: "Completed", value: stats.completed },
    { label: "Total spent", value: formatPrice(stats.totalSpent) },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Customer dashboard</h1>
      <ListState status={status} errorMessage={errorMessage} onRetry={reload} isEmpty={false}>
        {stats && (
          <>
            <StatGrid cards={cards} />
            <RecentBookings bookings={stats.recent} />
          </>
        )}
      </ListState>
    </div>
  );
}
