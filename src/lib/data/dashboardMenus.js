// Role onujayi sidebar menu. Menu lukano shudhu subidha, asol block server er API te
export const dashboardMenus = {
  customer: [
    { label: "Overview", href: "/dashboard/customer" },
    { label: "My bookings", href: "/dashboard/customer/bookings" },
  ],
  owner: [
    { label: "Overview", href: "/dashboard/owner" },
    { label: "My vehicles", href: "/dashboard/owner/vehicles" },
    { label: "Booking requests", href: "/dashboard/owner/requests" },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin" },
    { label: "Users", href: "/dashboard/admin/users" },
    { label: "Bookings", href: "/dashboard/admin/bookings" },
    { label: "Payments", href: "/dashboard/admin/payments" },
  ],
};

// Overview shudhu exact match e active, noile shob page e Overview active dekhato
export function isActiveMenuItem(pathname, href, roleHome) {
  if (href === roleHome) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
