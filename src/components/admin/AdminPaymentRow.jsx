"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import StatusBadge from "@/components/shared/StatusBadge";
import { api } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";

// Ekta payment. Shudhu refund_due hole "Mark refunded" button ashe (server o 409 dey)
export default function AdminPaymentRow({ payment, onChanged }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isWorking, setIsWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const closeDialog = () => {
    setIsOpen(false);
    setErrorMessage("");
  };

  const markRefunded = async () => {
    setIsWorking(true);
    setErrorMessage("");
    try {
      await api(`/admin/payments/${payment._id}/refunded`, { method: "PATCH" });
      closeDialog();
      onChanged();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsWorking(false);
    }
  };

  return (
    <li className="rounded-xl border bg-card p-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-semibold">{formatPrice(payment.amount)}</p>
          <p className="break-all text-xs text-muted-foreground">Transaction {payment.tranId}</p>
        </div>
        <StatusBadge status={payment.status} />
      </div>
      <p className="mt-1 break-all text-sm text-muted-foreground">
        {payment.customer ? `${payment.customer.name} (${payment.customer.email})` : "Customer not available"}
        {payment.createdAt && ` · ${formatDate(payment.createdAt.slice(0, 10))}`}
      </p>

      {payment.status === "refund_due" && (
        <Button type="button" size="lg" className="mt-3" onClick={() => setIsOpen(true)}>
          Mark refunded
        </Button>
      )}

      <ConfirmDialog
        isOpen={isOpen}
        title="Mark this payment as refunded?"
        description="Only do this after you have sent the money back. The booking's payment status will also become refunded."
        confirmLabel="Mark refunded"
        workingLabel="Saving..."
        isWorking={isWorking}
        errorMessage={errorMessage}
        onConfirm={markRefunded}
        onClose={closeDialog}
      />
    </li>
  );
}
