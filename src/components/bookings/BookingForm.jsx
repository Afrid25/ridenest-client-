"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import FormError from "@/components/shared/FormError";
import BookedDays from "@/components/bookings/BookedDays";
import { bookingSchema } from "@/lib/validation/bookingSchema";
import { MAX_RENTAL_DAYS, countRentalDays, findBookedDaysInRange, getTodayInDhaka } from "@/lib/bookingDates";
import { rentalModeLabels } from "@/lib/data/rentalModes";
import { formatDate, formatPrice } from "@/lib/format";
import { showServerError } from "@/lib/formErrors";
import { api } from "@/lib/api";
import useApiData from "@/lib/useApiData";

// Din ta valid range e (1 theke 30) thakle number dey, noile null. Estimate shudhu tokhon dekhai
function getValidDayCount(startDate, endDate) {
  if (!startDate || !endDate || endDate < startDate) return null;
  const days = countRentalDays(startDate, endDate);
  return days <= MAX_RENTAL_DAYS ? days : null;
}

// Sudhu customer ei form dekhe (BookingPanel ta check kore)
export default function BookingForm({ vehicleId, pricePerDay, rentalModes }) {
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState("");
  const bookedDaysData = useApiData(`/vehicles/${vehicleId}/booked-days`, []);
  const bookedDays = bookedDaysData.data;

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: { rentalMode: rentalModes[0], startDate: "", endDate: "" },
  });

  const [startDate, endDate] = useWatch({ control, name: ["startDate", "endDate"] });
  const today = getTodayInDhaka();
  const dayCount = getValidDayCount(startDate, endDate);
  const estimatedTotal = dayCount ? dayCount * pricePerDay : null;

  const handleValidSubmit = async (values) => {
    // Booked din porle server e jawar age-i bolei dei. Server tao abar check kore
    const clashingDays = findBookedDaysInRange(bookedDays, values.startDate, values.endDate);
    if (clashingDays.length > 0) {
      setError("startDate", { message: `These days are already booked: ${clashingDays.map(formatDate).join(", ")}` });
      return;
    }

    setIsSending(true);
    setFormError("");
    try {
      const result = await api("/bookings", { method: "POST", body: { vehicleId, ...values } });
      router.push(`/dashboard/customer/bookings/${result.data._id}`);
    } catch (error) {
      setFormError(showServerError(error, setError));
      // 409 mane kew age book korechhe, tai din gulo abar ani
      if (error.status === 409) bookedDaysData.reload();
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="space-y-4 rounded-xl border bg-card p-4 sm:p-5">
      <h2 className="text-lg font-semibold">Book this vehicle</h2>

      <fieldset className="space-y-1.5">
        <legend className="text-sm font-medium">Rental mode</legend>
        <div className="flex flex-wrap gap-2">
          {rentalModes.map((mode) => (
            <label
              key={mode}
              className="cursor-pointer rounded-lg border px-3 py-2 text-sm has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:ring-2 has-focus-visible:ring-primary"
            >
              <input type="radio" value={mode} className="sr-only" {...register("rentalMode")} />
              {rentalModeLabels[mode]}
            </label>
          ))}
        </div>
      </fieldset>

      <BookedDays days={bookedDays} status={bookedDaysData.status} onRetry={bookedDaysData.reload} />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="startDate" label="Start date" error={errors.startDate?.message}>
          <Input
            id="startDate"
            type="date"
            min={today}
            className="h-10 bg-card"
            aria-invalid={Boolean(errors.startDate)}
            aria-describedby={errors.startDate ? "startDate-error" : undefined}
            {...register("startDate")}
          />
        </FormField>
        <FormField id="endDate" label="End date" error={errors.endDate?.message}>
          <Input
            id="endDate"
            type="date"
            min={startDate || today}
            className="h-10 bg-card"
            aria-invalid={Boolean(errors.endDate)}
            aria-describedby={errors.endDate ? "endDate-error" : undefined}
            {...register("endDate")}
          />
        </FormField>
      </div>

      <p className="text-xs text-muted-foreground">Both days count. You can rent for 1 to {MAX_RENTAL_DAYS} days.</p>

      {estimatedTotal && (
        <div className="rounded-lg bg-muted p-3 text-sm" aria-live="polite">
          <p>
            {dayCount} {dayCount === 1 ? "day" : "days"} &times; {formatPrice(pricePerDay)}
          </p>
          <p className="mt-1 text-base font-bold">Estimated total: {formatPrice(estimatedTotal)}</p>
          <p className="mt-1 text-xs text-muted-foreground">The server calculates the final total.</p>
        </div>
      )}

      <FormError message={formError} />
      <Button type="submit" size="lg" className="h-10 w-full" disabled={isSending}>
        {isSending ? "Booking..." : "Book now"}
      </Button>
    </form>
  );
}
