import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function VehicleNotFound() {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">Vehicle not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">It may have been removed or the link is wrong.</p>
      <Link href="/vehicles" className={`${buttonVariants({ size: "lg" })} mt-4`}>
        Browse vehicles
      </Link>
    </div>
  );
}
