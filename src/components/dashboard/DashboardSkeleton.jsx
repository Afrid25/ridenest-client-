import { Skeleton } from "@/components/ui/skeleton";

// User check hocche ba redirect hocche, tokhon kono page na dekhiye skeleton dekhai
export default function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 p-6" aria-busy="true">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}
