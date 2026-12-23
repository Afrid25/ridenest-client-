import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// "Are you sure" dialog. vehicle null hole bondho. Server error (jemon 409) dialog er bhitorei dekhai
export default function DeleteVehicleDialog({ vehicle, isDeleting, errorMessage, onConfirm, onClose }) {
  return (
    <AlertDialog open={Boolean(vehicle)} onOpenChange={(isOpen) => !isOpen && !isDeleting && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this vehicle?</AlertDialogTitle>
          <AlertDialogDescription>
            {vehicle?.title} will be removed permanently. You cannot undo this. If it has active bookings, hide it
            instead.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {errorMessage && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <Button type="button" variant="destructive" disabled={isDeleting} onClick={onConfirm}>
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
