import { z } from "zod";

export const reviewFormSchema = z.object({
  title: z.string().trim().min(1, "Review title is required"),
  description: z.string().trim(),
  productName: z.string().trim(),
  sentiments: z.array(z.string()),
});
