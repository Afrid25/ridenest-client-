import { z } from "zod";

// Password rule server er shathe mile: 8 theke 64 character
const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(64, "Password must be at most 64 characters");

const emailSchema = z.email("Enter a valid email address");

export const signInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be at most 60 characters"),
  email: emailSchema,
  password: passwordSchema,
  // Admin sign up theke hoy na, shudhu customer ba owner
  role: z.enum(["customer", "owner"], "Choose customer or owner"),
});
