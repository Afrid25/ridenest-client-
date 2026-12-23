"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import FormField from "@/components/shared/FormField";
import FormError from "@/components/shared/FormError";
import { bookingDatesSchema } from "@/lib/validation/bookingSchema";
import { getTodayInDhaka } from "@/lib/bookingDates";
import { showServerError } from "@/lib/formErrors";
import { api } from "@/lib/api";

// Pending booking er tarikh bodlano. Dialog bondho hole form ta unmount hoy, tai purono error thakena
function EditDatesForm({ booking, onSaved, onClose }) {
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingDatesSchema),
    defaultValues: { startDate: booking.startDate, endDate: booking.endDate },
  });

  const handleValidSubmit = async (values) => {
    setIsSending(true);
    setFormError("");
    try {
      await api(`/bookings/${booking._id}`, { method: "PATCH", body: values });
      onSaved();
    } catch (error) {
      // 409: hold shesh ba notun tarikh already booked, message ekhane dekhai
      setFormError(showServerError(error, setError));
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="edit-startDate" label="Start date" error={errors.startDate?.message}>
          <Input id="edit-startDate" type="date" min={getTodayInDhaka()} className="h-10" {...register("startDate")} />
        </FormField>
        <FormField id="edit-endDate" label="End date" error={errors.endDate?.message}>
          <Input id="edit-endDate" type="date" min={getTodayInDhaka()} className="h-10" {...register("endDate")} />
        </FormField>
      </div>
      <FormError message={formError} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" size="lg" disabled={isSending} onClick={onClose}>
          Go back
        </Button>
        <Button type="submit" size="lg" disabled={isSending}>
          {isSending ? "Saving..." : "Save dates"}
        </Button>
      </div>
    </form>
  );
}

export default function EditDatesDialog({ booking, isOpen, onSaved, onClose }) {
  return (
    <Dialog open={isOpen} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change dates</DialogTitle>
          <DialogDescription>The hold time stays the same. The server recalculates the total.</DialogDescription>
        </DialogHeader>
        <EditDatesForm booking={booking} onSaved={onSaved} onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
}
