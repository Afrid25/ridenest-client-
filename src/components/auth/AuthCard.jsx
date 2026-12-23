import Link from "next/link";

// Sign in ar sign up er common frame: heading, form, niche onno page er link
export default function AuthCard({ title, subtitle, switchText, switchLabel, switchHref, children }) {
  return (
    <section className="flex flex-1 items-start justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md rounded-xl border bg-card p-6 sm:p-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {switchText}{" "}
          <Link
            href={switchHref}
            className="rounded-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
          >
            {switchLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
