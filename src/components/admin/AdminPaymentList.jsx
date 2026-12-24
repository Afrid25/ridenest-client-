"use client";

import { useState } from "react";
import AdminPaymentRow from "@/components/admin/AdminPaymentRow";
import FilterSelect from "@/components/shared/FilterSelect";
import ListState from "@/components/shared/ListState";
import PageControls from "@/components/shared/PageControls";
import { buildQuery } from "@/lib/buildQuery";
import useApiData from "@/lib/useApiData";

const PAGE_SIZE = 10;
const statusOptions = [
  { value: "", label: "All statuses" },
  { value: "initiated", label: "Initiated" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "refund_due", label: "Refund due" },
  { value: "refunded", label: "Refunded" },
];

export default function AdminPaymentList() {
  const [filters, setFilters] = useState({ status: "", page: 1 });
  const { data: payments, meta, status, errorMessage, reload } = useApiData(
    `/admin/payments${buildQuery({ ...filters, limit: PAGE_SIZE })}`,
    []
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Payments</h1>
      <div className="max-w-xs">
        <FilterSelect
          id="payment-status-filter"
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
        isEmpty={payments.length === 0}
        emptyTitle="No payments found"
        emptyText="Try a different status."
      >
        <ul className="space-y-3">
          {payments.map((payment) => (
            <AdminPaymentRow key={payment._id} payment={payment} onChanged={reload} />
          ))}
        </ul>
        <PageControls meta={meta} onPageChange={(page) => setFilters((previous) => ({ ...previous, page }))} />
      </ListState>
    </div>
  );
}
