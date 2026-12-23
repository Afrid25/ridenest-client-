import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

// Data page er chaar obostha: loading skeleton, error + retry, empty + ekta action, noile data (children)
export default function ListState({ status, errorMessage, onRetry, isEmpty, emptyTitle, emptyText, emptyAction, children }) {
  if (status === "loading") {
    return (
      <div className="space-y-3" aria-busy="true">
        {[0, 1, 2].map((index) => (
          <Skeleton key={index} className="h-28 w-full" />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-xl border bg-card p-6 text-center">
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
        <Button type="button" size="lg" className="mt-3" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <h2 className="text-lg font-semibold">{emptyTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{emptyText}</p>
        {emptyAction && (
          <Link href={emptyAction.href} className={`${buttonVariants({ size: "lg" })} mt-4`}>
            {emptyAction.label}
          </Link>
        )}
      </div>
    );
  }

  return children;
}
