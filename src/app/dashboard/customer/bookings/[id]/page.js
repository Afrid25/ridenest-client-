import CustomerBookingDetails from "@/components/bookings/CustomerBookingDetails";

export const metadata = { title: "Booking details" };

export default async function CustomerBookingDetailsPage({ params, searchParams }) {
  const { id } = await params;
  const { payment, session_id: sessionId } = await searchParams;
  return <CustomerBookingDetails bookingId={id} paymentHint={payment} sessionId={sessionId} />;
}
