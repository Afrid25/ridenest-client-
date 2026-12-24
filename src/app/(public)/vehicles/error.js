"use client";

import { Button } from "@/components/ui/button";

// Vehicle list e kono error hole ei page dekhay. reset() abar chesta kore.
// Production e Next error.message lukiye fele, tai nijer lekha message dei
export default function VehiclesError({ reset }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">Could not load vehicles</h1>
      <p className="mt-2 text-sm text-muted-foreground">Check your price range, or try again in a moment.</p>
      <Button size="lg" className="mt-4" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
