import { z } from "zod";
import { optionalPhoneField } from "@/lib/validation";

export const consumerProfileUpdateSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  phoneNumber: optionalPhoneField,
  dob: z.string(),
  gender: z.string(),
  country: z.string(),
});

export const retailerProfileUpdateSchema = z.object({
  ownerName: z.string().trim().min(1, "Owner name is required"),
  organizationName: z.string().trim().min(1, "Organization name is required"),
  phoneNumber: optionalPhoneField,
  dateOfEstablishment: z.string(),
  country: z.string(),
});
