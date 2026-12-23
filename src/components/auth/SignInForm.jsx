"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import OrDivider from "@/components/auth/OrDivider";
import AuthNotice from "@/components/auth/AuthNotice";
import { signInSchema } from "@/lib/validation/authSchemas";

export default function SignInForm() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signInSchema), defaultValues: { email: "", password: "" } });

  // Validation pass korle ba Google button e click korle chole. Server nai, tai shudhu message dekhai
  const showNotice = () => setHasSubmitted(true);

  return (
    <form onSubmit={handleSubmit(showNotice)} noValidate className="space-y-4">
      <GoogleButton onClick={showNotice} />
      <OrDivider />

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

      <AuthNotice isVisible={hasSubmitted} />
      <Button type="submit" size="lg" className="h-10 w-full">
        Sign in
      </Button>
    </form>
  );
}
