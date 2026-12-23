"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import PasswordInput from "@/components/auth/PasswordInput";
import RoleSelect from "@/components/auth/RoleSelect";
import GoogleButton from "@/components/auth/GoogleButton";
import OrDivider from "@/components/auth/OrDivider";
import AuthNotice from "@/components/auth/AuthNotice";
import { signUpSchema } from "@/lib/validation/authSchemas";

export default function SignUpForm() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", role: "customer" },
  });

  // Validation pass korle ba Google button e click korle chole. Server nai, tai shudhu message dekhai
  const showNotice = () => setHasSubmitted(true);

  return (
    <form onSubmit={handleSubmit(showNotice)} noValidate className="space-y-4">
      <GoogleButton onClick={showNotice} />
      <OrDivider />

      <FormField id="name" label="Full name" error={errors.name?.message}>
        <Input
          id="name"
          autoComplete="name"
          className="h-10"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
      </FormField>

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
          autoComplete="new-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
      </FormField>

      <RoleSelect error={errors.role?.message} registerProps={register("role")} />

      <AuthNotice isVisible={hasSubmitted} />
      <Button type="submit" size="lg" className="h-10 w-full">
        Create account
      </Button>
    </form>
  );
}
