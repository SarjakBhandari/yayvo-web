import { z } from "zod";
import { emailField, passwordField, phoneField } from "../../../lib/validation";

export const consumerSchema = z
  .object({
    fullName: z.string().trim().min(1, "Full name is required"),
    username: z.string().trim().min(3, "Username must be at least 3 characters"),
    phoneNumber: phoneField,
    email: emailField,
    dob: z.string().optional(), // optional
    gender: z.enum(["Male", "Female", "Other"]),
    country: z.string().trim().min(1, "Country is required"),
    profilePicture: z.string().url("Must be a valid URL").optional(),
    password: passwordField,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ConsumerData = z.infer<typeof consumerSchema>;
