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

// "Are you sure" dialog. Delete, cancel, reject shob jaygay ek-i. Server error (jemon 409) dialog er bhitorei dekhai.
// Confirm e dialog nijei bondho hoy na, parent shofol hole isOpen false kore
export default function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel,
  workingLabel,
  isWorking,
  errorMessage,
  onConfirm,
  onClose,
}) {
  return (
    <AlertDialog open={isOpen} onOpenChange={(nextOpen) => !nextOpen && !isWorking && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {errorMessage && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isWorking}>Go back</AlertDialogCancel>
          <Button type="button" variant="destructive" disabled={isWorking} onClick={onConfirm}>
            {isWorking ? workingLabel : confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
