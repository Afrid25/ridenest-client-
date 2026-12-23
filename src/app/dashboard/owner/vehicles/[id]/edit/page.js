import EditVehicleScreen from "@/components/owner/EditVehicleScreen";

export const metadata = { title: "Edit vehicle" };

export default async function EditVehiclePage({ params }) {
  const { id } = await params;
  return <EditVehicleScreen vehicleId={id} />;
}
