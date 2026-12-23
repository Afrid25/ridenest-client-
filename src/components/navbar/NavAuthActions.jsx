"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { buttonVariants, Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

// Navbar er dan pashe: logged out hole Sign in/Sign up, logged in hole Dashboard/Logout.
// isMobile e duto button grid e pashapashi, onNavigate diye mobile menu bondho hoy
export default function NavAuthActions({ isMobile = false, onNavigate }) {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const handleLogout = async () => {
    onNavigate?.();
    await logout();
    router.push("/");
  };

  const wrapperClass = isMobile ? "grid grid-cols-2 gap-2" : "flex items-center gap-2";
  const buttonSize = isMobile ? "h-10" : "";

  // Loading er somoy ekta khali jaiga rakhi, jeno data ashle navbar lafay na
  if (loading) {
    return <div aria-hidden="true" className={cn(wrapperClass, "invisible")}>
      <span className="h-10 w-20" />
      <span className="h-10 w-20" />
    </div>;
  }

  if (user) {
    return (
      <div className={wrapperClass}>
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className={cn(buttonVariants({ size: "lg", variant: isMobile ? "outline" : "ghost" }), buttonSize, !isMobile && "text-white")}
        >
          Dashboard
        </Link>
        <Button type="button" size="lg" className={buttonSize} onClick={handleLogout}>
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <Link
        href="/sign-in"
        onClick={onNavigate}
        className={cn(buttonVariants({ size: "lg", variant: isMobile ? "outline" : "ghost" }), buttonSize, !isMobile && "text-white")}
      >
        Sign in
      </Link>
      <Link href="/sign-up" onClick={onNavigate} className={cn(buttonVariants({ size: "lg" }), buttonSize)}>
        Sign up
      </Link>
    </div>
  );
}
