import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// Kono vehicle na mille. Clear filters e /vehicles e jay, mane shob filter muche
export default function NoResults() {
  return (
    <div className="rounded-xl border bg-card p-8 text-center">
      <h2 className="text-lg font-semibold">No vehicles match</h2>
      <p className="mt-1 text-sm text-muted-foreground">Try a different search or remove some filters.</p>
      <Link href="/vehicles" className={`${buttonVariants({ size: "lg" })} mt-4`}>
        Clear filters
      </Link>
    </div>
  );
}
