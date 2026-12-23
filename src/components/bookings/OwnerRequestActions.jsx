"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { api } from "@/lib/api";
import { getTodayInDhaka } from "@/lib/bookingDates";
import { formatDate } from "@/lib/format";

// Owner er button: paid hole Approve/Reject, approved hole Complete (rental shesh howar por)
export default function OwnerRequestActions({ booking, onChanged }) {
  const [isWorking, setIsWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isRejectOpen, setIsRejectOpen] = useState(false);

  const canDecide = booking.status === "paid";
  const canComplete = booking.status === "approved";
  // Server o check kore (409), ekhane shudhu button disable kori
  const hasRentalEnded = getTodayInDhaka() >= booking.endDate;

  const runAction = async (path, body) => {
    setIsWorking(true);
    setErrorMessage("");
    try {
      await api(`/bookings/${booking._id}/${path}`, { method: "PATCH", body });
      setIsRejectOpen(false);
      onChanged();
    } catch (error) {
      // 409 hole (customer ager mohurte cancel korse) message dekhai
      setErrorMessage(error.message);
    } finally {
      setIsWorking(false);
    }
  };

  const closeRejectDialog = () => {
    setIsRejectOpen(false);
    setErrorMessage("");
  };

  if (!canDecide && !canComplete) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap gap-2">
        {canDecide && (
          <>
            <Button type="button" size="lg" disabled={isWorking} onClick={() => runAction("decision", { decision: "approved" })}>
              Approve
            </Button>
            <Button type="button" variant="outline" size="lg" disabled={isWorking} onClick={() => setIsRejectOpen(true)}>
              Reject
            </Button>
          </>
        )}
        {canComplete && (
          <Button type="button" size="lg" disabled={isWorking || !hasRentalEnded} onClick={() => runAction("complete")}>
            Mark completed
          </Button>
        )}
      </div>
      {canComplete && !hasRentalEnded && (
        <p className="text-xs text-muted-foreground">You can complete this from {formatDate(booking.endDate)}.</p>
      )}
      {errorMessage && !isRejectOpen && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <ConfirmDialog
        isOpen={isRejectOpen}
        title="Reject this booking?"
        description="The days will be released and the customer's payment will be marked for refund."
        confirmLabel="Reject booking"
        workingLabel="Rejecting..."
        isWorking={isWorking}
        errorMessage={errorMessage}
        onConfirm={() => runAction("decision", { decision: "rejected" })}
        onClose={closeRejectDialog}
      />
    </div>
  );
}
