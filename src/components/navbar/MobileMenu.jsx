"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, isActiveLink } from "@/lib/data/navLinks";
import { cn } from "@/lib/utils";

// Chhoto screen e hamburger button ar tar menu
export default function MobileMenu() {
  // Menu khola ache kina seta ei state e thake
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Link e click korle menu bondho hobe, noile notun page eo khola theke jay
  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen);

  // Menu khola thakle Escape chaple bondho hobe. Bondho hole listener shoriye dei
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const getLinkClass = (href) =>
    cn(
      "block rounded-md px-3 py-2 text-base font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary",
      isActiveLink(pathname, href)
        ? "border-l-4 border-primary bg-white/10 text-white"
        : "text-white/70 hover:bg-white/10 hover:text-white"
    );

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={toggleMenu}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="flex size-10 items-center justify-center rounded-md text-white outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary"
      >
        {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-16 border-t border-white/10 bg-foreground px-4 pb-4 pt-2"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={getLinkClass(link.href)}
                  aria-current={isActiveLink(pathname, link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              href="/sign-in"
              onClick={closeMenu}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10")}
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              onClick={closeMenu}
              className={cn(buttonVariants({ size: "lg" }), "h-10")}
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
