"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import OrDivider from "@/components/auth/OrDivider";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
const MIN_WIDTH = 200;
const MAX_WIDTH = 400;

// Google Identity Services er button. Login korle Google ekta "credential" (ID token) dey,
// seta amra server e pathai. Client ID na thakle button ar "or" line duto-i lukano
export default function GoogleButton({ onCredential }) {
  const buttonRef = useRef(null);
  // Google shudhu prothombar callback dhore rakhe, tai ref e rakhi jeno shob somoy notun function pay
  const onCredentialRef = useRef(onCredential);

  useEffect(() => {
    onCredentialRef.current = onCredential;
  }, [onCredential]);

  // Script load hole (ba page e agei load thakle) button ankhe
  const renderGoogleButton = () => {
    if (!window.google || !buttonRef.current) return;

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => onCredentialRef.current(response.credential),
    });

    const width = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, buttonRef.current.offsetWidth));
    window.google.accounts.id.renderButton(buttonRef.current, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      width,
    });
  };

  if (!GOOGLE_CLIENT_ID) return null;

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={renderGoogleButton} />
      <div ref={buttonRef} className="flex min-h-10 w-full justify-center" />
      <OrDivider />
    </>
  );
}
