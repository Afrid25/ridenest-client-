import AuthCard from "@/components/auth/AuthCard";
import SignInForm from "@/components/auth/SignInForm";
import { getSafeRedirect, buildAuthLink } from "@/lib/authRedirect";

export const metadata = { title: "Sign in" };

// searchParams Next 16 e Promise, tai await lage
export default async function SignInPage({ searchParams }) {
  const { redirect } = await searchParams;
  const safeRedirect = getSafeRedirect(redirect);

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to book or manage your vehicles."
      switchText="New to RideNest?"
      switchLabel="Create an account"
      switchHref={buildAuthLink("/sign-up", safeRedirect)}
    >
      <SignInForm redirectTo={safeRedirect} />
    </AuthCard>
  );
}
