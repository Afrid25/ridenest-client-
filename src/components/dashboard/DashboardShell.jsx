"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Logo from "@/components/shared/Logo";
import SidebarNav from "@/components/dashboard/SidebarNav";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import { useAuth } from "@/context/AuthContext";

// Dashboard er pura frame. Ekhane user check kore redirect kori, tarpor sidebar + page dekhai
export default function DashboardShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  // Mobile drawer khola ache kina
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // Logout cholche kina. Logout e user null hoy, tokhon "user nai" mone kore sign-in e na pathai
  const isLoggingOutRef = useRef(false);

  // URL er 3rd part e role thake: /dashboard/customer/... -> "customer"
  const pathRole = pathname.split("/")[2];
  const isInOwnArea = Boolean(user) && pathRole === user.role;

  useEffect(() => {
    // Loading e redirect korle reload dile logged in user o baire chole jay
    if (loading || isLoggingOutRef.current) return;

    if (!user) {
      router.replace(`/sign-in?redirect=${encodeURIComponent(pathname)}`);
    } else if (!isInOwnArea) {
      // /dashboard ba onno role er page: nijer role er home e pathai
      router.replace(`/dashboard/${user.role}`);
    }
  }, [loading, user, isInOwnArea, pathname, router]);

  const closeDrawer = () => setIsDrawerOpen(false);

  const handleLogout = async () => {
    isLoggingOutRef.current = true;
    try {
      await logout();
    } finally {
      router.replace("/");
    }
  };

  if (loading || !isInOwnArea) return <DashboardSkeleton />;

  return (
    <div className="flex flex-1 flex-col">
      <header className="bg-foreground">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="md:hidden">
              <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                <SheetTrigger
                  aria-label="Open dashboard menu"
                  render={<Button type="button" variant="ghost" size="icon-lg" className="text-white hover:bg-white/10 hover:text-white" />}
                >
                  <Menu className="size-6" />
                </SheetTrigger>
                <SheetContent side="left" className="p-4">
                  <SheetHeader className="p-0">
                    <SheetTitle>Menu</SheetTitle>
                  </SheetHeader>
                  <SidebarNav role={user.role} onNavigate={closeDrawer} />
                </SheetContent>
              </Sheet>
            </div>
            <Logo />
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden text-sm text-white/70 sm:block">
              {user.name} <span className="capitalize">({user.role})</span>
            </p>
            <Button type="button" size="lg" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="hidden w-60 shrink-0 border-r bg-card p-4 md:block">
          <SidebarNav role={user.role} />
        </aside>
        <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
