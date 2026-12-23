import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { buildQueryString } from "@/lib/vehicleQuery";

// Previous / Next link. Page number URL e thake, tai reload ba share korleo same page
export default function Pagination({ meta, currentParams }) {
  const { page, totalPages } = meta;
  if (totalPages <= 1) return null;

  const getPageHref = (targetPage) => {
    const queryString = buildQueryString(currentParams, { page: targetPage > 1 ? String(targetPage) : "" });
    return queryString ? `/vehicles?${queryString}` : "/vehicles";
  };

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-between gap-3">
      {page > 1 ? (
        <Link href={getPageHref(page - 1)} className={buttonVariants({ variant: "outline", size: "lg" })}>
          Previous
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
      <p className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </p>
      {page < totalPages ? (
        <Link href={getPageHref(page + 1)} className={buttonVariants({ variant: "outline", size: "lg" })}>
          Next
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
    </nav>
  );
}
