import Link from "next/link";
import Logo from "@/components/shared/Logo";
import { navLinks, accountLinks } from "@/lib/data/navLinks";

const linkClass =
  "rounded-sm text-sm text-white/70 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-primary";

// Ekta link list banai, tai duto column er jonno ek-i chhoto function
function FooterLinkList({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Footer e shudhu shotti kotha: tagline, link ar copyright. Fake phone, address ba social link nai
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-white/70">
            Your Journey, Your Ride. Rent cars and bikes by the day.
          </p>
        </div>
        <FooterLinkList title="Explore" links={navLinks} />
        <FooterLinkList title="Account" links={accountLinks} />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-white/70">
          &copy; {currentYear} RideNest. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
