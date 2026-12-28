// admin/schema/registerSchemas.ts
import { z } from "zod";
import { emailField, passwordField, phoneField } from "@/lib/validation";

export const RegisterConsumerDto = z.object({
  email: emailField,
  password: passwordField,
  fullName: z.string().trim().min(1, "Full name is required"),
  username: z.string().trim().min(3, "Username must be at least 3 characters"),
  phoneNumber: phoneField,
  dob: z.string(),
  gender: z.string().trim().min(1, "Gender is required"),
  country: z.string().trim().min(1, "Country is required"),
  profilePicture: z.string().nullable().optional()
});
export type RegisterConsumerInput = z.infer<typeof RegisterConsumerDto>;

export const RegisterRetailerDto = z.object({
  email: emailField,
  password: passwordField,
  ownerName: z.string().trim().min(1, "Owner name is required"),
  organizationName: z.string().trim().min(1, "Organization name is required"),
  username: z.string().trim().min(3, "Username must be at least 3 characters"),
  phoneNumber: phoneField,
  dateOfEstablishment: z.string(),
  country: z.string().trim().min(1, "Country is required"),
  profilePicture: z.string().nullable().optional()
});
export type RegisterRetailerInput = z.infer<typeof RegisterRetailerDto>;
