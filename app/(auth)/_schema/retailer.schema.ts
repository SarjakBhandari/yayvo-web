import { z } from "zod";
import { emailField, passwordField, phoneField } from "../../../lib/validation";

export const retailerSchema = z
  .object({
    ownerName: z.string().trim().min(1, "Owner name is required"),
    organizationName: z.string().trim().min(1, "Organization name is required"),
    email: emailField,
    username: z.string().trim().min(3, "Username must be at least 3 characters"),
    phoneNumber: phoneField,
    dateOfEstablishment: z.string().optional(),
    country: z.string().optional(),
    profilePicture: z.string().optional(),
    password: passwordField,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RetailerData = z.infer<typeof retailerSchema>;
