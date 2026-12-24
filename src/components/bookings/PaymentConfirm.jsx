"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

// Stripe theke ferar por URL e ?session_id= thake. Webhook nai, tai ei page nijei server ke confirm korte bole
export default function PaymentConfirm({ sessionId, onConfirmed }) {
  const router = useRouter();
  const pathname = usePathname();
  const [attempt, setAttempt] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  // Dev e effect duibar chole, tai eki attempt duibar pathano thamate ref
  const startedAttemptRef = useRef(0);

  useEffect(() => {
    if (startedAttemptRef.current === attempt) return;
    startedAttemptRef.current = attempt;

    const confirmPayment = async () => {
      try {
        await api("/payments/confirm", { method: "POST", body: { sessionId } });
        // Age booking reload, tarpor URL theke session_id muche felo
        onConfirmed();
        router.replace(pathname);
      } catch (error) {
        // Error hole session_id URL e thake, jeno "Check again" kaj kore
        setErrorMessage(error.message);
      }
    };
    confirmPayment();
  }, [attempt, sessionId, onConfirmed, router, pathname]);

  const handleCheckAgain = () => {
    setErrorMessage("");
    setAttempt((previous) => previous + 1);
  };

  if (!errorMessage) {
    return (
      <p role="status" className="rounded-lg border bg-card p-3 text-sm">
        Confirming your payment...
      </p>
    );
  }

  return (
    <div className="rounded-lg border bg-card p-3">
      <p role="alert" className="text-sm text-destructive">
        {errorMessage}
      </p>
      <Button type="button" size="lg" className="mt-2" onClick={handleCheckAgain}>
        Check again
      </Button>
    </div>
  );
}
