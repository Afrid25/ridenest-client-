import CustomerBookingDetails from "@/components/bookings/CustomerBookingDetails";

export const metadata = { title: "Booking details" };

export default async function CustomerBookingDetailsPage({ params }) {
  const { id } = await params;
  return <CustomerBookingDetails bookingId={id} />;
}
