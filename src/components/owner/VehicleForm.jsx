"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/shared/FormField";
import FormError from "@/components/shared/FormError";
import TextField from "@/components/owner/TextField";
import VehicleTypeFields from "@/components/owner/VehicleTypeFields";
import { vehicleSchema } from "@/lib/validation/vehicleSchema";
import { showServerError } from "@/lib/formErrors";
import { emptyVehicleValues, toFormValues, toRequestBody, ALLOWED_IMAGE_HOST } from "@/lib/vehicleForm";

// Server er error e field er naam "images", kintu amader form e eta "imageUrls"
const serverFieldNames = { images: "imageUrls" };

// Add ar edit duto-i ei ek form. vehicle thakle edit, na thakle add.
// onSubmit(body) parent dey, error hole throw kore, ekhane dekhai
export default function VehicleForm({ vehicle, onSubmit, submitLabel }) {
  const isEdit = Boolean(vehicle);
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vehicleSchema),
    defaultValues: vehicle ? toFormValues(vehicle) : emptyVehicleValues,
  });
  const category = useWatch({ control, name: "category" });

  // Bike e gele with_driver bad, noile bike e driver shoho save hoto
  const handleCategoryChange = (event) => {
    if (event.target.value === "bike") setValue("rentalModes", ["self_drive"]);
  };

  const setServerFieldError = (field, error) => setError(serverFieldNames[field] ?? field, error);

  const handleValidSubmit = async (values) => {
    setIsSending(true);
    setFormError("");
    try {
      await onSubmit(toRequestBody(values, isEdit));
    } catch (error) {
      setFormError(showServerError(error, setServerFieldError));
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="space-y-4 rounded-xl border bg-card p-4 sm:p-6">
      <VehicleTypeFields
        register={(name) => (name === "category" ? register(name, { onChange: handleCategoryChange }) : register(name))}
        category={category}
        isEdit={isEdit}
        error={errors.rentalModes?.message}
      />

      <TextField id="title" label="Title" error={errors.title?.message} registration={register("title")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField id="brand" label="Brand" error={errors.brand?.message} registration={register("brand")} />
        <TextField id="location" label="Location" error={errors.location?.message} registration={register("location")} />
        <TextField id="year" label="Year" type="number" inputMode="numeric" error={errors.year?.message} registration={register("year")} />
        <TextField id="pricePerDay" label="Price per day (BDT)" type="number" inputMode="numeric" error={errors.pricePerDay?.message} registration={register("pricePerDay")} />
      </div>

      <FormField id="description" label="Description (optional)" error={errors.description?.message}>
        <Textarea id="description" rows={4} className="bg-card" aria-invalid={Boolean(errors.description)} {...register("description")} />
      </FormField>

      <FormField id="imageUrls" label="Image URLs, one per line (1 to 5)" error={errors.imageUrls?.message}>
        <Textarea
          id="imageUrls"
          rows={4}
          className="bg-card"
          placeholder={`https://${ALLOWED_IMAGE_HOST}/photo-...`}
          aria-invalid={Boolean(errors.imageUrls)}
          aria-describedby={errors.imageUrls ? "imageUrls-error" : undefined}
          {...register("imageUrls")}
        />
      </FormField>

      <FormError message={formError} />
      <Button type="submit" size="lg" className="h-10 w-full sm:w-auto" disabled={isSending}>
        {isSending ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
