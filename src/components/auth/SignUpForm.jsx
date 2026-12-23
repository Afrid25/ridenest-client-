"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/shared/FormField";
import FormError from "@/components/shared/FormError";
import PasswordInput from "@/components/auth/PasswordInput";
import RoleSelect from "@/components/auth/RoleSelect";
import GoogleButton from "@/components/auth/GoogleButton";
import useAuthSubmit from "@/components/auth/useAuthSubmit";
import { signUpSchema } from "@/lib/validation/authSchemas";

export default function SignUpForm({ redirectTo }) {
  const {
    register,
    handleSubmit,
    setError,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", role: "customer" },
  });
  const { sendAuthRequest, isSending, formError } = useAuthSubmit({ redirectTo, setFieldError: setError });

  const handleValidSubmit = (values) => sendAuthRequest("/auth/register", values);
  // Google diye notun account hole jei role select kora ache seta jay. Purono account e server eta ignore kore
  const handleGoogleCredential = (credential) =>
    sendAuthRequest("/auth/google", { credential, role: getValues("role") });

  return (
    <form onSubmit={handleSubmit(handleValidSubmit)} noValidate className="space-y-4">
      <GoogleButton onCredential={handleGoogleCredential} />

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

      <FormError message={formError} />
      <Button type="submit" size="lg" className="h-10 w-full" disabled={isSending}>
        {isSending ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
