"use client";

import { useEffect, useState } from "react";
import { getSecondsLeft } from "@/lib/bookingDates";

// Unpaid booking 30 minute dhore rakha hoy. Koto somoy baki seta dekhai
export default function HoldCountdown({ holdExpiresAt }) {
  // Ekhon er somoy state e rakhi, jeno protibar ekhane Date.now() na likhte hoy
  const [nowMs, setNowMs] = useState(() => Date.now());
  const secondsLeft = getSecondsLeft(holdExpiresAt, nowMs);
  const isExpired = secondsLeft === 0;

  useEffect(() => {
    if (isExpired) return;

    const intervalId = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(intervalId);
  }, [isExpired]);

  if (isExpired) {
    return <p className="text-sm text-muted-foreground">Hold expired. Refresh to see the latest status.</p>;
  }

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <p className="text-sm">
      Time left to pay: <span className="font-semibold tabular-nums">{minutes}:{seconds}</span>
    </p>
  );
}
