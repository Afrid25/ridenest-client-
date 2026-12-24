"use client";

import { useState } from "react";
import AdminUserRow from "@/components/admin/AdminUserRow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FilterSelect from "@/components/shared/FilterSelect";
import ListState from "@/components/shared/ListState";
import PageControls from "@/components/shared/PageControls";
import { buildQuery } from "@/lib/buildQuery";
import useApiData from "@/lib/useApiData";

const PAGE_SIZE = 10;
const roleFilterOptions = [
  { value: "", label: "All roles" },
  { value: "customer", label: "Customer" },
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
];
const statusFilterOptions = [
  { value: "", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
];

// Admin er user list: search, role/status filter, page. Filter bodlale page 1 e ferot jai
export default function AdminUserList() {
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState({ search: "", role: "", status: "", page: 1 });
  const { data: users, meta, status, errorMessage, reload } = useApiData(
    `/admin/users${buildQuery({ ...filters, limit: PAGE_SIZE })}`,
    []
  );

  const changeFilter = (name, value) => setFilters((previous) => ({ ...previous, [name]: value, page: 1 }));
  const handleSearch = (event) => {
    event.preventDefault();
    changeFilter("search", searchText.trim());
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="grid gap-3 rounded-xl border bg-card p-3 sm:grid-cols-3">
        <form onSubmit={handleSearch} className="space-y-1 sm:col-span-3">
          <label htmlFor="user-search" className="text-sm font-medium">
            Search by name or email
          </label>
          <div className="flex gap-2">
            <Input id="user-search" type="search" value={searchText} onChange={(event) => setSearchText(event.target.value)} className="h-10" />
            <Button type="submit" size="lg" className="h-10">
              Search
            </Button>
          </div>
        </form>
        <FilterSelect id="role-filter" label="Role" value={filters.role} options={roleFilterOptions} onChange={(value) => changeFilter("role", value)} />
        <FilterSelect id="status-filter" label="Status" value={filters.status} options={statusFilterOptions} onChange={(value) => changeFilter("status", value)} />
      </div>

      <ListState
        status={status}
        errorMessage={errorMessage}
        onRetry={reload}
        isEmpty={users.length === 0}
        emptyTitle="No users found"
        emptyText="Try a different search or filter."
      >
        <ul className="space-y-3">
          {users.map((user) => (
            <AdminUserRow key={user.id} user={user} onChanged={reload} />
          ))}
        </ul>
        <PageControls meta={meta} onPageChange={(page) => setFilters((previous) => ({ ...previous, page }))} />
      </ListState>
    </div>
  );
}
