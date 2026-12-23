import Link from "next/link";
import { CarFront } from "lucide-react";

// Navbar ar footer duto jaygay logo ek-i, tai alada component
export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 rounded-md text-lg font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <CarFront className="size-6" aria-hidden="true" />
      <span>RideNest</span>
    </Link>
  );
}
