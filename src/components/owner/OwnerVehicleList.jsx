"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import OwnerVehicleRow from "@/components/owner/OwnerVehicleRow";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import useApiData from "@/lib/useApiData";
import { api } from "@/lib/api";

export default function OwnerVehicleList() {
  const { data: vehicles, setData: setVehicles, status, errorMessage, reload } = useApiData("/vehicles/mine", []);
  // Kon vehicle e hide/publish cholche (button disable korar jonno)
  const [busyVehicleId, setBusyVehicleId] = useState(null);
  const [actionError, setActionError] = useState("");
  // Kon vehicle delete korar confirm dialog khola ache
  const [vehicleToDelete, setVehicleToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Hide <-> publish. Server e pathai, shofol hole list e shudhu oi vehicle er status bodlai
  const handleToggleStatus = async (vehicle) => {
    const nextStatus = vehicle.status === "published" ? "hidden" : "published";
    setBusyVehicleId(vehicle._id);
    setActionError("");
    try {
      await api(`/vehicles/${vehicle._id}`, { method: "PATCH", body: { status: nextStatus } });
      setVehicles((current) => current.map((item) => (item._id === vehicle._id ? { ...item, status: nextStatus } : item)));
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusyVehicleId(null);
    }
  };

  const openDeleteDialog = (vehicle) => {
    setDeleteError("");
    setVehicleToDelete(vehicle);
  };
  const closeDeleteDialog = () => setVehicleToDelete(null);

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setDeleteError("");
    try {
      await api(`/vehicles/${vehicleToDelete._id}`, { method: "DELETE" });
      setVehicles((current) => current.filter((item) => item._id !== vehicleToDelete._id));
      closeDeleteDialog();
    } catch (error) {
      // 409 hole ekhane message ashe, dialog khola thake
      setDeleteError(error.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const renderBody = () => {
    if (status === "loading") {
      return (
        <div className="space-y-3" aria-busy="true">
          {[0, 1, 2].map((index) => (
            <Skeleton key={index} className="h-24 w-full" />
          ))}
        </div>
      );
    }
    if (status === "error") {
      return (
        <div className="rounded-xl border bg-card p-6 text-center">
          <p role="alert" className="text-sm text-destructive">{errorMessage}</p>
          <Button type="button" size="lg" className="mt-3" onClick={reload}>Try again</Button>
        </div>
      );
    }
    if (vehicles.length === 0) {
      return (
        <div className="rounded-xl border bg-card p-8 text-center">
          <h2 className="text-lg font-semibold">No vehicles yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">Add your first car or bike to start getting bookings.</p>
          <Link href="/dashboard/owner/vehicles/new" className={`${buttonVariants({ size: "lg" })} mt-4`}>
            Add a vehicle
          </Link>
        </div>
      );
    }
    return (
      <ul className="space-y-3">
        {vehicles.map((vehicle) => (
          <OwnerVehicleRow
            key={vehicle._id}
            vehicle={vehicle}
            isBusy={busyVehicleId === vehicle._id}
            onToggleStatus={handleToggleStatus}
            onDelete={openDeleteDialog}
          />
        ))}
      </ul>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">My vehicles</h1>
        <Link href="/dashboard/owner/vehicles/new" className={buttonVariants({ size: "lg" })}>
          Add vehicle
        </Link>
      </div>

      {actionError && <p role="alert" className="text-sm text-destructive">{actionError}</p>}
      {renderBody()}

      <ConfirmDialog
        isOpen={Boolean(vehicleToDelete)}
        title="Delete this vehicle?"
        description={`${vehicleToDelete?.title ?? "This vehicle"} will be removed permanently. You cannot undo this. If it has active bookings, hide it instead.`}
        confirmLabel="Delete"
        workingLabel="Deleting..."
        isWorking={isDeleting}
        errorMessage={deleteError}
        onConfirm={handleConfirmDelete}
        onClose={closeDeleteDialog}
      />
    </div>
  );
}
