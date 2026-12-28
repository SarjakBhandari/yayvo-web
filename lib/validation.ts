import { z } from "zod";

export const emailField = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Enter a valid email address");

export const phoneField = z
  .string()
  .trim()
  .min(5, "Enter a valid phone number")
  .max(25, "Phone number is too long")
  .regex(/^\+?[0-9\s().-]+$/, "Enter a valid phone number");

export const optionalPhoneField = z.preprocess(
  (value) => typeof value === "string" && !value.trim() ? undefined : value,
  phoneField.optional(),
);

export const passwordField = z
  .string()
  .min(8, "Password must be at least 8 characters");
