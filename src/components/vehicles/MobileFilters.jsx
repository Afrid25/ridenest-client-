"use client";

import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import FilterFields from "@/components/vehicles/FilterFields";

// Mobile e filter sheet e khole. Desktop e ei button lukano
export default function MobileFilters() {
  return (
    <div className="md:hidden">
      <Sheet>
        <SheetTrigger render={<Button type="button" variant="outline" size="lg" className="h-10 bg-card" />}>
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters
        </SheetTrigger>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto p-4">
          <SheetHeader className="p-0">
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <FilterFields idPrefix="mobile" />
        </SheetContent>
      </Sheet>
    </div>
  );
}
