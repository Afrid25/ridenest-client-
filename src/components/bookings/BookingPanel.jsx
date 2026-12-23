"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import BookingForm from "@/components/bookings/BookingForm";
import { useAuth } from "@/context/AuthContext";
import { buildAuthLink } from "@/lib/authRedirect";

// Booking form er age dekhe user ke: logged out -> sign in, owner/admin -> note, customer -> form
export default function BookingPanel({ vehicleId, pricePerDay, rentalModes }) {
  const { user, loading } = useAuth();

  if (loading) return <Skeleton className="h-64 w-full" />;

  if (!user) {
    // Sign in er pore ei vehicle er page e fire ashbe
    const signInHref = buildAuthLink("/sign-in", `/vehicles/${vehicleId}`);
    return (
      <div className="space-y-3 rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-lg font-semibold">Book this vehicle</h2>
        <p className="text-sm text-muted-foreground">Sign in as a customer to choose your dates and book.</p>
        <Link href={signInHref} className={buttonVariants({ size: "lg" })}>
          Sign in to book
        </Link>
      </div>
    );
  }

  if (user.role !== "customer") {
    return (
      <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground sm:p-5">
        Only customers can book vehicles. You are signed in as {user.role === "owner" ? "an owner" : "an admin"}.
      </div>
    );
  }

  return <BookingForm vehicleId={vehicleId} pricePerDay={pricePerDay} rentalModes={rentalModes} />;
}
