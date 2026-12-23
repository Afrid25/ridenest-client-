import { Button } from "@/components/ui/button";

// List er Previous / Next. page state parent e, tai URL e jay na (dashboard e URL share lagena)
export default function PageControls({ meta, onPageChange }) {
  if (!meta || meta.totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-3">
      <Button type="button" variant="outline" size="lg" disabled={meta.page <= 1} onClick={() => onPageChange(meta.page - 1)}>
        Previous
      </Button>
      <p className="text-sm text-muted-foreground">
        Page {meta.page} of {meta.totalPages}
      </p>
      <Button type="button" variant="outline" size="lg" disabled={meta.page >= meta.totalPages} onClick={() => onPageChange(meta.page + 1)}>
        Next
      </Button>
    </nav>
  );
}
