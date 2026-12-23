"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import VehicleForm from "@/components/owner/VehicleForm";
import VehicleFormPage from "@/components/owner/VehicleFormPage";
import useApiData from "@/lib/useApiData";
import { api } from "@/lib/api";

export default function EditVehicleScreen({ vehicleId }) {
  const router = useRouter();
  const { data: vehicles, status, errorMessage, reload } = useApiData("/vehicles/mine", []);

  // Hidden vehicle public API te pai na, tai owner er nijer list (/mine) theke khuji
  const vehicle = vehicles.find((item) => item._id === vehicleId);

  const handleUpdate = async (body) => {
    await api(`/vehicles/${vehicleId}`, { method: "PATCH", body });
    router.push("/dashboard/owner/vehicles");
  };

  if (status === "loading") {
    return (
      <VehicleFormPage title="Edit vehicle">
        <Skeleton className="h-96 w-full" />
      </VehicleFormPage>
    );
  }

  if (status === "error") {
    return (
      <VehicleFormPage title="Edit vehicle">
        <p role="alert" className="text-sm text-destructive">{errorMessage}</p>
        <Button type="button" size="lg" onClick={reload}>Try again</Button>
      </VehicleFormPage>
    );
  }

  if (!vehicle) {
    return (
      <VehicleFormPage title="Vehicle not found">
        <p className="text-sm text-muted-foreground">This vehicle does not exist or is not yours.</p>
      </VehicleFormPage>
    );
  }

  return (
    <VehicleFormPage title="Edit vehicle">
      <VehicleForm vehicle={vehicle} onSubmit={handleUpdate} submitLabel="Save changes" />
    </VehicleFormPage>
  );
}
