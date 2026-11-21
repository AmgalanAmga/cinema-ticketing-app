import { z } from "zod";

export const phoneSchema = z.string().regex(/^[0-9]{8}$/, "Enter exactly 8 digits, e.g. 99112233.");

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: phoneSchema,
});
