"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EditDatesDialog from "@/components/bookings/EditDatesDialog";
import { api } from "@/lib/api";

const confirmTexts = {
  cancel: {
    title: "Cancel this booking?",
    description: "The days will be released. If you already paid, a refund will be due.",
    confirmLabel: "Cancel booking",
    workingLabel: "Cancelling...",
  },
  delete: {
    title: "Delete this booking?",
    description: "It will be removed from your list. You cannot undo this.",
    confirmLabel: "Delete",
    workingLabel: "Deleting...",
  },
};

// Customer er button gulo. Kon button dekhabe seta status/paymentStatus theke ashe (booking rules er table).
// Kaj shesh hole onChanged() dake, parent server theke abar data ane
export default function CustomerBookingActions({ booking, onChanged }) {
  // Kon dialog khola: "edit" | "cancel" | "delete" | null
  const [openDialog, setOpenDialog] = useState(null);
  const [isWorking, setIsWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [payErrorMessage, setPayErrorMessage] = useState("");

  const canPay = booking.status === "pending" && booking.paymentStatus === "unpaid";
  const canEdit = booking.status === "pending";
  const canCancel = booking.status === "pending" || booking.status === "paid";
  const canDelete = ["cancelled", "expired"].includes(booking.status) && booking.paymentStatus === "unpaid";

  const closeDialog = () => {
    setOpenDialog(null);
    setErrorMessage("");
  };

  const handleSaved = () => {
    closeDialog();
    onChanged("edit");
  };

  // cancel ba delete, duto-i ek-i dhoron: server e pathai, shofol hole dialog bondho
  const handleConfirm = async () => {
    setIsWorking(true);
    setErrorMessage("");
    try {
      if (openDialog === "cancel") await api(`/bookings/${booking._id}/cancel`, { method: "PATCH" });
      else await api(`/bookings/${booking._id}`, { method: "DELETE" });
      const finishedAction = openDialog;
      closeDialog();
      onChanged(finishedAction);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsWorking(false);
    }
  };

  // Server theke gateway er link ane, tarpor browser sheikhane niye jay. Shofol hole isPaying true-i thake (page chhere jay)
  const handlePay = async () => {
    setIsPaying(true);
    setPayErrorMessage("");
    try {
      const result = await api("/payments/init", { method: "POST", body: { bookingId: booking._id } });
      window.location.href = result.data.gatewayUrl;
    } catch (error) {
      // 409 hole hold shesh, 502 hole gateway somossa: server er message-i dekhai
      setPayErrorMessage(error.message);
      setIsPaying(false);
    }
  };

  const confirmText = confirmTexts[openDialog] ?? confirmTexts.cancel;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex flex-wrap gap-2">
        {canPay && (
          <Button type="button" size="lg" disabled={isPaying} onClick={handlePay}>
            {isPaying ? "Opening payment..." : "Pay now"}
          </Button>
        )}
        {canEdit && (
          <Button type="button" variant="outline" size="lg" onClick={() => setOpenDialog("edit")}>
            Edit dates
          </Button>
        )}
        {canCancel && (
          <Button type="button" variant="outline" size="lg" onClick={() => setOpenDialog("cancel")}>
            Cancel
          </Button>
        )}
        {canDelete && (
          <Button type="button" variant="outline" size="lg" className="text-destructive" onClick={() => setOpenDialog("delete")}>
            Delete
          </Button>
        )}
      </div>
      {payErrorMessage && (
        <p role="alert" className="text-sm text-destructive">
          {payErrorMessage}
        </p>
      )}

      <EditDatesDialog booking={booking} isOpen={openDialog === "edit"} onSaved={handleSaved} onClose={closeDialog} />
      <ConfirmDialog
        isOpen={openDialog === "cancel" || openDialog === "delete"}
        {...confirmText}
        isWorking={isWorking}
        errorMessage={errorMessage}
        onConfirm={handleConfirm}
        onClose={closeDialog}
      />
    </div>
  );
}
