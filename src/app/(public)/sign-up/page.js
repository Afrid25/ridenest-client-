import AuthCard from "@/components/auth/AuthCard";
import SignUpForm from "@/components/auth/SignUpForm";
import { getSafeRedirect, buildAuthLink } from "@/lib/authRedirect";

export const metadata = { title: "Sign up" };

export default async function SignUpPage({ searchParams }) {
  const { redirect } = await searchParams;
  const safeRedirect = getSafeRedirect(redirect);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Rent a vehicle or list your own."
      switchText="Already have an account?"
      switchLabel="Sign in"
      switchHref={buildAuthLink("/sign-in", safeRedirect)}
    >
      <SignUpForm redirectTo={safeRedirect} />
    </AuthCard>
  );
}
