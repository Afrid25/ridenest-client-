"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import FormError from "@/components/shared/FormError";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import useAuthSubmit from "@/components/auth/useAuthSubmit";
import { signInSchema } from "@/lib/validation/authSchemas";

// redirectTo: page theke ashe, already safe kora
export default function SignInForm({ redirectTo }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signInSchema), defaultValues: { email: "", password: "" } });
  const { sendAuthRequest, isSending, formError } = useAuthSubmit({ redirectTo, setFieldError: setError });

  // Client validation pass korle server e jay
  const handleValidSubmit = (values) => sendAuthRequest("/auth/login", values);
  const handleGoogleCredential = (credential) => sendAuthRequest("/auth/google", { credential });

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="space-y-4">
      <GoogleButton onCredential={handleGoogleCredential} />

      <FormField id="email" label="Email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          className="h-10"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
      </FormField>

      <FormField id="password" label="Password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
      </FormField>

      <FormError message={formError} />
      <Button type="submit" size="lg" className="h-10 w-full" disabled={isSending}>
        {isSending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
