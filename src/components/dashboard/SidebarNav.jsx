"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardMenus, isActiveMenuItem } from "@/lib/data/dashboardMenus";
import { cn } from "@/lib/utils";

// Role er menu list. Desktop sidebar ar mobile drawer duto jaygay ei ek-i component
export default function SidebarNav({ role, onNavigate }) {
  const pathname = usePathname();
  const menu = dashboardMenus[role];
  const roleHome = `/dashboard/${role}`;

  return (
    <nav aria-label="Dashboard">
      <ul className="space-y-1">
        {menu.map((item) => {
          const isActive = isActiveMenuItem(pathname, item.href, roleHome);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive ? "bg-muted text-foreground ring-1 ring-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
