import Link from "next/link";

// Add ar edit page er common upor ongsho: back link ar heading
export default function VehicleFormPage({ title, children }) {
  return (
    <div className="max-w-2xl space-y-4">
      <Link href="/dashboard/owner/vehicles" className="text-sm text-muted-foreground underline">
        Back to my vehicles
      </Link>
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </div>
  );
}
