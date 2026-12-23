"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";
import MobileMenu from "@/components/navbar/MobileMenu";
import { navLinks, isActiveLink } from "@/lib/data/navLinks";
import { cn } from "@/lib/utils";

// Upore thaka navbar. usePathname use kori active link chinhar jonno, tai client component
export default function Navbar() {
  const pathname = usePathname();

  // Active link e white text + niche blue line, jeno navy er upor bhalo dekha jay
  const getLinkClass = (href) =>
    cn(
      "border-b-2 px-1 py-1 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary",
      isActiveLink(pathname, href)
        ? "border-primary text-white"
        : "border-transparent text-white/70 hover:text-white"
    );

  return (
    <header className="sticky top-0 z-40 bg-foreground">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
      >
        <Logo />

        {/* Desktop e link ar button, mobile e ei duto lukano thake */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={getLinkClass(link.href)}
                aria-current={isActiveLink(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/sign-in"
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "text-white")}
          >
            Sign in
          </Link>
          <Link href="/sign-up" className={buttonVariants({ size: "lg" })}>
            Sign up
          </Link>
        </div>

        <MobileMenu />
      </nav>
    </header>
  );
}
