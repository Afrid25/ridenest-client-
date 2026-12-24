"use client";

import BarList from "@/components/dashboard/BarList";
import StatGrid from "@/components/dashboard/StatGrid";
import ListState from "@/components/shared/ListState";
import { formatPrice } from "@/lib/format";
import useApiData from "@/lib/useApiData";

// STATS.md: users, vehicles, bookings, revenue, refunds due + shesh 6 mashe revenue
export default function AdminOverview() {
  const { data: stats, status, errorMessage, reload } = useApiData("/dashboard/stats");

  const cards = stats && [
    { label: "Users", value: stats.users },
    { label: "Vehicles", value: stats.vehicles },
    { label: "Bookings", value: stats.bookings },
    { label: "Revenue", value: formatPrice(stats.revenue) },
    { label: "Refunds due", value: stats.refundsDue },
  ];
  const bars = stats?.monthlyRevenue.map((item) => ({
    label: item.month,
    value: item.revenue,
    display: formatPrice(item.revenue),
  }));

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <ListState status={status} errorMessage={errorMessage} onRetry={reload} isEmpty={false}>
        {stats && (
          <>
            <StatGrid cards={cards} />
            <BarList title="Revenue, last 6 months" items={bars} />
          </>
        )}
      </ListState>
    </div>
  );
}
