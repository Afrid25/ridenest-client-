// Stripe theke cancel kore ferar message. hint URL er, tai proof na: refund_due API er paymentStatus theke
export default function PaymentNotice({ hint, paymentStatus }) {
  const getMessage = () => {
    if (paymentStatus === "refund_due") return "Your payment arrived too late, so a refund is due.";
    if (hint === "cancelled") return "Payment cancelled. You can try again while your dates are held.";
    return "";
  };

  const message = getMessage();
  if (!message) return null;

  return (
    <p role="status" className="rounded-lg border bg-card p-3 text-sm">
      {message}
    </p>
  );
}
