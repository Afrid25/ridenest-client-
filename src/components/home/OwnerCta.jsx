import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function OwnerCta() {
  return (
    <section aria-labelledby="owner-heading" className="mx-auto w-full max-w-6xl px-4 py-8 pb-12">
      <div className="flex flex-col gap-4 rounded-xl bg-foreground p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 id="owner-heading" className="text-2xl font-bold">
            Own a car or bike?
          </h2>
          <p className="mt-1 text-white/70">List it on RideNest and approve the bookings you want.</p>
        </div>
        <Link href="/sign-up" className={`${buttonVariants({ size: "lg" })} h-10 shrink-0`}>
          Become an owner
        </Link>
      </div>
    </section>
  );
}
