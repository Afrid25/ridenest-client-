// Navbar ar footer duto jaygay ei list use hoy, tai ek jaygay rakha
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "How it works", href: "/#how-it-works" },
];

export const accountLinks = [
  { label: "Sign in", href: "/sign-in" },
  { label: "Sign up", href: "/sign-up" },
];

// Kon link ekhon active seta bole dey.
// "/#how-it-works" ta page er ekta section, tai oita kokhono active dekhai na
export function isActiveLink(pathname, href) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
