"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PaymentConfirm from "@/components/bookings/PaymentConfirm";
import PaymentNotice from "@/components/bookings/PaymentNotice";
import BookingSummary from "@/components/bookings/BookingSummary";
import CustomerBookingActions from "@/components/bookings/CustomerBookingActions";
import useApiData from "@/lib/useApiData";

// paymentHint: ?payment= (shudhu message), sessionId: ?session_id= (Stripe shesh, confirm korte hobe)
export default function CustomerBookingDetails({ bookingId, paymentHint, sessionId }) {
  const router = useRouter();
  const { data: booking, status, errorMessage, reload } = useApiData(`/bookings/${bookingId}`);

  // Delete korle ei page r kaj nai, list e jai. Baki kaj e data abar ani
  const handleChanged = (action) => (action === "delete" ? router.push("/dashboard/customer/bookings") : reload());

  const renderBody = () => {
    if (status === "loading") return <Skeleton className="h-40 w-full" />;

    if (status === "error") {
      return (
        <div className="rounded-xl border bg-card p-6 text-center">
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
          <Button type="button" size="lg" className="mt-3" onClick={reload}>
            Try again
          </Button>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        <PaymentNotice hint={paymentHint} paymentStatus={booking.paymentStatus} />
        <div className="rounded-xl border bg-card p-4">
          <BookingSummary booking={booking} isCustomerView>
            <CustomerBookingActions booking={booking} onChanged={handleChanged} />
          </BookingSummary>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-2xl space-y-4">
      <Link href="/dashboard/customer/bookings" className="text-sm text-muted-foreground underline">
        Back to my bookings
      </Link>
      <h1 className="text-2xl font-bold">Booking details</h1>
      {sessionId && <PaymentConfirm sessionId={sessionId} onConfirmed={reload} />}
      {renderBody()}
    </div>
  );
}
