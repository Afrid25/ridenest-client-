import { notFound } from "next/navigation";
import VehicleGallery from "@/components/vehicles/VehicleGallery";
import VehicleInfo from "@/components/vehicles/VehicleInfo";
import BookingPanel from "@/components/bookings/BookingPanel";
import { getVehicleById } from "@/lib/vehicles";

// Tab er title e gari r nam dekhanor jonno
export async function generateMetadata({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  return { title: vehicle ? vehicle.title : "Vehicle not found" };
}

export default async function VehicleDetailsPage({ params }) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  // Id na mille not-found.js dekhay
  if (!vehicle) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <VehicleGallery images={vehicle.images} title={vehicle.title} />
        <div className="space-y-6">
          <VehicleInfo vehicle={vehicle} />
          <BookingPanel vehicleId={vehicle._id} pricePerDay={vehicle.pricePerDay} rentalModes={vehicle.rentalModes} />
        </div>
      </div>
    </div>
  );
}
