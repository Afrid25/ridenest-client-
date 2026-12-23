import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata = { title: "Dashboard" };

// Dashboard public navbar/footer use kore na, tai (public) group er baire
export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}
