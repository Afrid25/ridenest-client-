import { cn } from "@/lib/utils";

// Rong THEME_AND_STATES.md er table er moto. Shobshomoy shabdo dekhai, shudhu rong na
const toneByStatus = {
  pending: "warning",
  refund_due: "warning",
  paid: "primary",
  approved: "success",
  completed: "success",
  rejected: "danger",
  failed: "danger",
  cancelled: "grey",
  expired: "grey",
  refunded: "grey",
  unpaid: "grey",
};

const toneClasses = {
  warning: "bg-warning/10 text-warning",
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  danger: "bg-destructive/10 text-destructive",
  grey: "bg-muted text-muted-foreground",
};

// "refund_due" -> "Refund due"
function toLabel(status) {
  const words = status.replace("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// label dile oi lekha dekhai (jemon customer ke "Paid, waiting for owner")
export default function StatusBadge({ status, label }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold",
        toneClasses[toneByStatus[status] ?? "grey"]
      )}
    >
      {label ?? toLabel(status)}
    </span>
  );
}
