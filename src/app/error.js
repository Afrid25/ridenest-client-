"use client";

import { Button } from "@/components/ui/button";

// Kono page hothat bhenge gele shada page er bodole eta dekhabe
export default function ErrorPage({ reset }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground">Please try again in a moment.</p>
      <Button type="button" size="lg" className="mt-4" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
