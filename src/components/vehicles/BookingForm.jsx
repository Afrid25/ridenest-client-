"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import AuthNotice from "@/components/auth/AuthNotice";
import { bookingSchema } from "@/lib/validation/bookingSchema";
import { MAX_RENTAL_DAYS, countRentalDays, getTodayInDhaka } from "@/lib/bookingDates";
import { rentalModeLabels } from "@/lib/data/rentalModes";
import { formatPrice } from "@/lib/format";

// Din ta valid range e (1 theke 30) thakle number dey, noile null. Estimate shudhu tokhon dekhai
function getValidDayCount(startDate, endDate) {
  if (!startDate || !endDate || endDate < startDate) return null;
  const days = countRentalDays(startDate, endDate);
  return days <= MAX_RENTAL_DAYS ? days : null;
}

export default function BookingForm({ pricePerDay, rentalModes }) {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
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

  // Validation pass korle chole. Server nai, tai booking toiri hoy na, shudhu message dekhai
  const handleValidSubmit = () => setHasSubmitted(true);

  return (
    <form
      onSubmit={handleSubmit(handleValidSubmit)}
      noValidate
      className="space-y-4 rounded-xl border bg-card p-4 sm:p-5"
    >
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

      <AuthNotice isVisible={hasSubmitted} />
      <Button type="submit" size="lg" className="h-10 w-full">
        Book now
      </Button>
    </form>
  );
}
