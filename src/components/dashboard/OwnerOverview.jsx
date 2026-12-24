"use client";

import BarList from "@/components/dashboard/BarList";
import StatGrid from "@/components/dashboard/StatGrid";
import ListState from "@/components/shared/ListState";
import { formatPrice } from "@/lib/format";
import useApiData from "@/lib/useApiData";

// "pending" -> "Pending" bar er label er jonno
const toLabel = (status) => status.charAt(0).toUpperCase() + status.slice(1);

// STATS.md: vehicles, waiting for approval, active, earnings + booking status onujayi bar
export default function OwnerOverview() {
  const { data: stats, status, errorMessage, reload } = useApiData("/dashboard/stats");

  const cards = stats && [
    { label: "Vehicles", value: stats.vehicles },
    { label: "Waiting for approval", value: stats.awaitingApproval },
    { label: "Active bookings", value: stats.active },
    { label: "Earnings", value: formatPrice(stats.earnings) },
  ];
  const bars = stats?.byStatus.map((item) => ({ label: toLabel(item.status), value: item.count }));

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Owner dashboard</h1>
      <ListState status={status} errorMessage={errorMessage} onRetry={reload} isEmpty={false}>
        {stats && (
          <>
            <StatGrid cards={cards} />
            <BarList title="Bookings by status" items={bars} />
          </>
        )}
      </ListState>
    </div>
  );
}
