"use client";

import { useRouter } from "next/navigation";
import VehicleForm from "@/components/owner/VehicleForm";
import VehicleFormPage from "@/components/owner/VehicleFormPage";
import { api } from "@/lib/api";

export default function AddVehicleScreen() {
  const router = useRouter();

  // Shofol hole list e jai. Fail hole VehicleForm error dekhay
  const handleCreate = async (body) => {
    await api("/vehicles", { method: "POST", body });
    router.push("/dashboard/owner/vehicles");
  };

  return (
    <VehicleFormPage title="Add a vehicle">
      <VehicleForm onSubmit={handleCreate} submitLabel="Add vehicle" />
    </VehicleFormPage>
  );
}
